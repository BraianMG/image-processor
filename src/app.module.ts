import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { HealthModule } from './modules/health/health.module';
import { ImageProcessorModule } from './modules/image-processor/image-processor.module';
import { ImagesModule } from './modules/images/images.module';
import { TasksModule } from './modules/tasks/tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(
      `mongodb://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}?authSource=admin`,
    ),
    HealthModule,
    TasksModule,
    ImagesModule,
    ImageProcessorModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
