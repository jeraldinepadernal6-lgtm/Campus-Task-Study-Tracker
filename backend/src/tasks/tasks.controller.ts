import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/auth.guard';
import { TasksService } from './tasks.service';
@Controller('tasks') @UseGuards(AuthGuard)
export class TasksController {
 constructor(private tasks:TasksService){}
 @Get() list(@Req() r:any){return this.tasks.list(r.user.sub)}
 @Post('import') importTasks(@Req() r:any){return this.tasks.importFromApi(r.user.sub)}
 @Post() create(@Req() r:any,@Body() b:any){return this.tasks.create(r.user.sub,b)}
 @Patch(':id') update(@Req() r:any,@Param('id') id:string,@Body() b:any){return this.tasks.update(r.user.sub,id,b)}
 @Delete(':id') remove(@Req() r:any,@Param('id') id:string){return this.tasks.remove(r.user.sub,id)}
}
