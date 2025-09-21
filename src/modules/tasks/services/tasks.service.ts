import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from 'src/core/entities/task.entity';
import { MongooseTaskRepository } from '../repositories/mongoose-task.repository';

@Injectable()
export class TasksService {
  constructor(private readonly taskRepository: MongooseTaskRepository) {}

  async create(originalPath: string) {
    const price = Math.round((5 + Math.random() * 45) * 100) / 100;
    const task = new Task(originalPath, price);
    const created = await this.taskRepository.create(task);

    // TODO: type response
    return {
      taskId: created.id,
      status: created.status,
      price: created.price,
    };
  }

  async findOne(taskId: string) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) throw new NotFoundException('Task not found');

    // TODO: type response
    return {
      taskId: task.id,
      status: task.status,
      price: task.price,
      images: task.images,
    };
  }
}
