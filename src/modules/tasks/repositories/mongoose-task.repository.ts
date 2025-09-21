import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { Task as TaskEntity } from '../../../core/entities/task.entity';
import { TaskRepository } from '../../../core/repositories/task.repository';
import { Task as TaskSchema } from '../schemas/task.schema';

@Injectable()
export class MongooseTaskRepository implements TaskRepository {
  constructor(
    @InjectModel(TaskSchema.name) private readonly taskModel: Model<TaskSchema>,
  ) {}

  async create(task: TaskEntity): Promise<TaskEntity> {
    const taskCreated = new this.taskModel({
      originalPath: task.originalPath,
      status: task.status,
      price: task.price,
      images: task.images,
    });
    const taskSaved = await taskCreated.save();

    const { originalPath, price, _id, status, images, createdAt, updatedAt } =
      taskSaved;

    // TODO: check again, don't repeat
    return new TaskEntity(originalPath, price, {
      id: _id.toString(),
      status: status,
      images: images ?? [],
      createdAt: createdAt,
      updatedAt: updatedAt,
    });
  }

  async findById(taskId: string): Promise<TaskEntity | null> {
    const task = await this.taskModel
      .findById(taskId)
      .populate('images')
      .lean();
    if (!task) return null;

    const { originalPath, price, _id, status, images, createdAt, updatedAt } =
      task;

    // TODO: check again, don't repeat
    return new TaskEntity(originalPath, price, {
      id: _id.toString(),
      status: status,
      images: images ?? [],
      createdAt: createdAt,
      updatedAt: updatedAt,
    });
  }

  async update(task: Partial<TaskEntity>): Promise<TaskEntity> {
    const { images: newImages } = task;
    const taskUpdated = await this.taskModel.findByIdAndUpdate(
      task.id,
      {
        ...task,
        images: newImages?.map(
          (image) => new mongoose.Types.ObjectId(image.id),
        ),
      },
      { new: true },
    );
    if (!taskUpdated) throw new Error('Task not found when updating');

    const { originalPath, price, _id, status, images, createdAt, updatedAt } =
      taskUpdated;

    // TODO: check again, don't repeat
    return new TaskEntity(originalPath, price, {
      id: _id.toString(),
      status: status,
      images: images ?? [],
      createdAt: createdAt,
      updatedAt: updatedAt,
    });
  }
}
