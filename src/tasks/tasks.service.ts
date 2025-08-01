import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './entities/task.entity';
import { UpdateTaskDto } from './dto/update-task.dto';

export interface TaskDto extends CreateTaskDto {
  id: string | number;
}

@Injectable()
export class TasksService {
  // TODO: Add in-memory storage
  // TODO: Implement findAll(), findOne(), create(), delete()

  private tasks: TaskDto[] = [];

  findAll(query: TaskDto): TaskDto[] {

    return this.tasks.filter(task => {
      return Object.entries(query).every(([key, value]) => {
        return task[key] === value;
      });
    });
  }

  findOne(id: string | number): TaskDto | undefined {
    const taskFound = this.tasks.find(task => task.id === id);

    if (!taskFound) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return taskFound;
  }

  create(task: CreateTaskDto): TaskDto {
    const newTask: TaskDto = {
      ...task,
      id: (this.tasks.length + 1).toString(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

  delete(id: string | number): TaskDto {
    const taskIndex = this.tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    const [deletedTask] = this.tasks.splice(taskIndex, 1);
    return deletedTask;
  }

  update(id: string | number, updateDto: UpdateTaskDto): TaskDto {
    const taskIndex = this.tasks.findIndex(task => String(task.id) === String(id));
    if (taskIndex === -1) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updateDto };
    return this.tasks[taskIndex];
  }

}
