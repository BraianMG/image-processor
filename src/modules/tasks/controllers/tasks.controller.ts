import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { isValidObjectId } from 'mongoose';
import { TasksService } from '../services/tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(@Body('path') path: string) {
    if (!path) {
      throw new BadRequestException('path is required');
    }

    return this.tasksService.create(path);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    console.log(`id: ${id}`);
    if (!isValidObjectId(id)) {
      throw new BadRequestException('invalid id');
    }

    return this.tasksService.findOne(id);
  }
}
