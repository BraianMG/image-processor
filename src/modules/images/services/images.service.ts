import { Injectable } from '@nestjs/common';
import { Image } from '../../../core/entities/image.entity';

@Injectable()
export class ImagesService {
  create(image: Image) {
    return 'This action adds a new image';
  }

  findOne(id: number) {
    return `This action returns a #${id} image`;
  }
}
