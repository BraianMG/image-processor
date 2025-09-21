import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Image, ImageSchema } from './schemas/image.schema';
import { ImagesService } from './services/images.service';
import { MongooseImageRepository } from './repositories/mongoose-image.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Image.name, schema: ImageSchema }]),
  ],
  controllers: [],
  providers: [ImagesService, MongooseImageRepository],
  exports: [ImagesService],
})
export class ImagesModule {}
