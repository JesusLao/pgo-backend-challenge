import { Controller, Get, Post, Delete, Param, Body, Query, NotFoundException, Patch } from '@nestjs/common';
import { TaskDto, TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  // TODO: Implement GET /tasks
  @Get()
  async getAllTasks(@Query() query: any): Promise<TaskDto[] > {
    if (query.isDone !== undefined) {
      query.isDone = query.isDone === 'true';
    }
    var queryDto: TaskDto = query as TaskDto;
    return this.tasksService.findAll(queryDto);
  }

  // TODO: Implement GET /tasks/:id
  @Get(':id')
  async getTaskById(@Param('id') id: string | number): Promise<TaskDto> {
    const task = this.tasksService.findOne(id);
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return task;
  }

  // TODO: Implement POST /tasks
  @Post()
  async createTask(@Body() createTaskDto: CreateTaskDto): Promise<TaskDto> {
    return this.tasksService.create(createTaskDto);
  }

  @Patch(':id')
  async updateTask(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto): Promise<TaskDto> {
    return this.tasksService.update(id, updateTaskDto);
  }

  // TODO: Implement DELETE /tasks/:id
  @Delete(':id')
  async deleteTask(@Param('id') id: string) { 
    const task = this.tasksService.delete(id);
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return task;
  }
}
