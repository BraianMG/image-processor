import { TaskStatus } from '../enums/task.enum';
import { Image } from './image.entity';

export class Task {
  readonly id?: string;
  readonly originalPath: string;
  status: TaskStatus;
  price: number;
  images: Image[] = [];
  readonly createdAt?: Date;
  readonly updatedAt?: Date;

  constructor(
    originalPath: string,
    price: number,
    props?: {
      id?: string;
      status?: TaskStatus;
      images?: Image[];
      createdAt?: Date;
      updatedAt?: Date;
    },
  ) {
    this.id = props?.id;
    this.originalPath = originalPath;
    this.status = props?.status ?? TaskStatus.PENDING;
    this.price = price;
    this.images = props?.images ?? [];
    this.createdAt = props?.createdAt;
    this.updatedAt = props?.updatedAt;
  }

  markCompleted(images: Image[]) {
    this.status = TaskStatus.COMPLETED;
    this.images = images;
  }

  markFailed() {
    this.status = TaskStatus.FAILED;
  }
}
