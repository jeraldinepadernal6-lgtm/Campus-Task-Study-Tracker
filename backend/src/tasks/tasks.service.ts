import { BadGatewayException, BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

// Third-party REST API from the Postman Public REST APIs collection
const API = 'https://jsonplaceholder.typicode.com/todos';

@Injectable()
export class TasksService {
  constructor(private db: PrismaService) {}

  // One helper for every API request, with a clear error message if it fails
  private async callApi(path: string, method = 'GET', body?: object): Promise<any> {
    try {
      const res = await fetch(API + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      return await res.json();
    } catch {
      throw new BadGatewayException('Could not reach the task API. Please try again.');
    }
  }

  // JSONPlaceholder only has records 1-200. New POSTs are simulated (id 201), not stored.
  private isStored(externalId: number | null) {
    return externalId !== null && externalId <= 200;
  }

  list(userId: string) {
    return this.db.task.findMany({ where: { userId }, orderBy: [{ deadline: 'asc' }, { createdAt: 'desc' }] });
  }

  // READ: GET sample todos and save the ones not yet imported
  async importFromApi(userId: string) {
    const todos = await this.callApi('?_limit=5');
    let added = 0;
    for (const t of todos) {
      if (await this.db.task.findFirst({ where: { userId, externalId: t.id } })) continue;
      await this.db.task.create({ data: { title: t.title, completed: t.completed, externalId: t.id, userId } });
      added++;
    }
    return { message: `${added} task(s) imported from the API.` };
  }

  // CREATE: POST
  async create(userId: string, d: any) {
    if (!d.title?.trim()) throw new BadRequestException('Title is required.');
    const todo = await this.callApi('', 'POST', { userId: 1, title: d.title, completed: false });
    return this.db.task.create({
      data: {
        title: d.title,
        description: d.description || null,
        deadline: d.deadline ? new Date(d.deadline) : null,
        externalId: todo.id,
        userId,
      },
    });
  }

  // UPDATE: PATCH
  async update(userId: string, id: string, d: any) {
    const old = await this.db.task.findFirst({ where: { id, userId } });
    if (!old) throw new NotFoundException('Task not found');
    if (d.title !== undefined && !d.title.trim()) throw new BadRequestException('Title is required.');
    if (this.isStored(old.externalId)) {
      await this.callApi(`/${old.externalId}`, 'PATCH', { title: d.title, completed: d.completed });
    }
    return this.db.task.update({
      where: { id },
      data: {
        ...(d.title !== undefined ? { title: d.title } : {}),
        ...(d.description !== undefined ? { description: d.description } : {}),
        ...(d.deadline !== undefined ? { deadline: d.deadline ? new Date(d.deadline) : null } : {}),
        ...(d.completed !== undefined ? { completed: d.completed } : {}),
      },
    });
  }

  // DELETE
  async remove(userId: string, id: string) {
    const old = await this.db.task.findFirst({ where: { id, userId } });
    if (!old) throw new NotFoundException('Task not found');
    if (this.isStored(old.externalId)) await this.callApi(`/${old.externalId}`, 'DELETE');
    await this.db.task.delete({ where: { id } });
    return { message: 'Task deleted.' };
  }
}
