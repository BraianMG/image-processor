import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TasksController } from './controllers/tasks.controller';
import { MongooseTaskRepository } from './repositories/mongoose-task.repository';
import { Task, TaskSchema } from './schemas/task.schema';
import { TasksService } from './services/tasks.service';
import { ImageProcessorModule } from '../image-processor/image-processor.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
    ImageProcessorModule,
  ],
  controllers: [TasksController],
  providers: [TasksService, MongooseTaskRepository],
  exports: [TasksService],
})
export class TasksModule {}
