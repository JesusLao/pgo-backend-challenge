import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TaskDto, TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { title } from 'process';
import { NotFoundException } from '@nestjs/common';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;
  const createDto: CreateTaskDto = { title: 'New', description: 'Desc', isDone: false };
  const task: TaskDto = { ...createDto, id: '1' };

  let tasksArray: TaskDto[] = [];

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: {
            findAll: jest.fn(() => tasksArray),
            findOne: jest.fn((id) => tasksArray.find(t => t.id === id)),
            create: jest.fn((dto) => {
              const newTask = { ...dto, id: (tasksArray.length + 1).toString() };
              tasksArray.push(newTask);
              return newTask;
            }),
            update: jest.fn((id, updateDto) => {
              const taskIndex = tasksArray.findIndex(t => t.id === id);
              if (taskIndex !== -1) {
                tasksArray[taskIndex] = { ...tasksArray[taskIndex], ...updateDto };
                return tasksArray[taskIndex];
              }
              return undefined;
            }),
            delete: jest.fn((id) => {
              const idx = tasksArray.findIndex(t => t.id === id);
              if (idx !== -1) {
                return tasksArray.splice(idx, 1)[0];
              }
              return undefined;
            }),
          },
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a task', async () => {
    expect((await controller.createTask(createDto)).id).toEqual('1');
  });

  it('should return an array from getAllTasks', async () => {
    expect(await controller.getAllTasks({})).toEqual([task]);
  });

  it('should return a task by id', async () => {
    expect(await controller.getTaskById('1')).toEqual(task);
  });

  it('should throw NotFoundException if task not found', async () => {
  await expect(controller.getTaskById('2')).rejects.toThrow(NotFoundException);
});

  it('should update a task', async () => {
    const updateDto: UpdateTaskDto = { title: 'Updated Title' };
    // Asegúrate de que la tarea exista antes de actualizar
    await controller.createTask(createDto);
    const updated = await controller.updateTask('1', updateDto);
    expect(updated.title).toBe('Updated Title');
    expect(updated.id).toBe('1');
    expect(updated.description).toBe('Desc');
    expect(updated.isDone).toBe(false);
  });

  it('should delete a task', async () => {
    expect(await controller.deleteTask('1')).toEqual({ ...task, title: 'Updated Title' });
  });
  
  it('should throw NotFoundException if task to delete not found', async () => {
  await expect(controller.deleteTask('3')).rejects.toThrow(NotFoundException);
});

});