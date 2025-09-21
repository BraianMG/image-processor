import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Image as ImageEntity } from '../../../core/entities/image.entity';
import { ImageRepository } from '../../../core/repositories/image.repository';
import { Image as ImageSchema } from '../schemas/image.schema';

@Injectable()
export class MongooseImageRepository implements ImageRepository {
  constructor(
    @InjectModel(ImageSchema.name)
    private readonly imageModel: Model<ImageSchema>,
  ) {}

  async create(image: ImageEntity): Promise<ImageEntity> {
    const imageCreated = new this.imageModel({
      resolution: image.resolution,
      path: image.path,
      md5: image.md5,
    });
    const imageSaved = await imageCreated.save();

    const { resolution, path, md5, _id, createdAt, updatedAt } = imageSaved;

    // TODO: check again, don't repeat
    return new ImageEntity(resolution, path, md5, {
      id: _id.toString(),
      createdAt: createdAt,
      updatedAt: updatedAt,
    });
  }

  async findById(imageId: string): Promise<ImageEntity | null> {
    const image = await this.imageModel.findById(imageId).lean();
    if (!image) return null;

    const { resolution, path, md5, _id, createdAt, updatedAt } = image;

    // TODO: check again, don't repeat
    return new ImageEntity(resolution, path, md5, {
      id: _id.toString(),
      createdAt: createdAt,
      updatedAt: updatedAt,
    });
  }
}
