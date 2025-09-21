import { Image } from '../entities/image.entity';

export interface ImageRepository {
  create(image: Image): Promise<Image>;
  findById(imageId: string): Promise<Image | null>;
}
