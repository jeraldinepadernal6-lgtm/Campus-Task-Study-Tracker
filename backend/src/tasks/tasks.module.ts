import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { AuthGuard } from '../common/auth.guard';
@Module({imports:[JwtModule.register({secret:process.env.JWT_SECRET || 'dev-secret-change-me'})],controllers:[TasksController],providers:[TasksService,AuthGuard]}) export class TasksModule{}
