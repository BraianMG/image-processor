import { Image } from './image.entity';

export type TaskStatus = 'pending' | 'completed' | 'failed';

export class Task {
  readonly id?: string;
  status: TaskStatus;
  images: Image[] = [];
  price: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    readonly originalPath: string,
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
    this.status = props?.status ?? 'pending';
    this.images = props?.images ?? [];
    this.price = price;
    this.createdAt = props?.createdAt ?? new Date();
    this.updatedAt = props?.updatedAt ?? new Date();
  }

  markCompleted(images: Image[]) {
    this.status = 'completed';
    this.images = images;
    this.updatedAt = new Date();
  }

  markFailed() {
    this.status = 'failed';
    this.updatedAt = new Date();
  }
}
