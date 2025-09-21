import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  async create(path: string) {
    return `This action adds a new task using ${path}`;
  }

  async findOne(id: string) {
    return `This action returns a ${id} task`;
  }
}
