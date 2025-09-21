import { Module } from '@nestjs/common';
import { ImageProcessorService } from './image-processor.service';
import { ImagesModule } from '../images/images.module';

@Module({
  imports: [ImagesModule],
  providers: [ImageProcessorService],
  exports: [ImageProcessorService],
})
export class ImageProcessorModule {}
