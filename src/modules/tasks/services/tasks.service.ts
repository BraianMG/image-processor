import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../../../core/entities/task.entity';
import { ImageProcessorService } from '../../../modules/image-processor/image-processor.service';
import { MongooseTaskRepository } from '../repositories/mongoose-task.repository';

@Injectable()
export class TasksService {
  constructor(
    private readonly taskRepository: MongooseTaskRepository,
    private readonly imageProcessorService: ImageProcessorService,
  ) {}

  async create(originalPath: string) {
    const price = this.randomPrice(5, 50);
    const task = new Task(originalPath, price);
    const taskCreated = await this.taskRepository.create(task);

    // TODO: Analyze the use of Redis to queue these tasks
    this.imageProcessorService
      .processImageForTask(originalPath)
      .then(async (imageList) => {
        taskCreated.markCompleted(imageList);
        await this.update(taskCreated);
      })
      .catch(async (error) => {
        taskCreated.markFailed();
        await this.update(taskCreated);
        // TODO: Handle errors appropriately
        console.error(error);
      });

    // TODO: type response
    return {
      taskId: taskCreated.id,
      status: taskCreated.status,
      price: taskCreated.price,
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
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      images: task.images.map((image) => ({
        resolution: image.resolution,
        path: image.path,
      })),
    };
  }

  async update(task: Partial<Task>) {
    const taskUpdated = await this.taskRepository.update(task);

    // TODO: type response
    return {
      taskId: taskUpdated.id,
      status: taskUpdated.status,
      price: taskUpdated.price,
      images: taskUpdated.images,
    };
  }

  private randomPrice(min: number, max: number, decimals = 2): number {
    if (min > max) {
      throw new Error('The minimum cannot be greater than the maximum');
    }

    const random = Math.random() * (max - min) + min;
    return parseFloat(random.toFixed(decimals));
  }
}
