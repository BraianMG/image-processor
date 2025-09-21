import { Injectable, NotFoundException } from '@nestjs/common';
import { Image } from '../../../core/entities/image.entity';
import { MongooseImageRepository } from '../repositories/mongoose-image.repository';

@Injectable()
export class ImagesService {
  constructor(private readonly imageRepository: MongooseImageRepository) {}

  async create(imageInfo: Image) {
    const image = new Image(
      imageInfo.resolution,
      imageInfo.path,
      imageInfo.md5,
    );
    const created = await this.imageRepository.create(image);

    // TODO: type response
    return {
      imageId: created.id,
      resolution: created.resolution,
      path: created.path,
      md5: created.md5,
    };
  }

  async findOne(imageId: string) {
    const image = await this.imageRepository.findById(imageId);
    if (!image) throw new NotFoundException('Image not found');

    // TODO: type response
    return {
      imageId: image.id,
      resolution: image.resolution,
      path: image.path,
      md5: image.md5,
    };
  }
}
