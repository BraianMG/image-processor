import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import sharp from 'sharp';
import { createHash } from 'crypto';
import { ImagesService } from '../images/services/images.service';

export interface ImageInfo {
  resolution: string;
  path: string;
  md5: string;
  id?: string;
}

export interface ImageProcessingOptions {
  fit?: keyof sharp.FitEnum;
  withoutEnlargement?: boolean;
}

export interface ProcessedImageInfo {
  originalPath: string;
  originalName: string;
  extension: string;
  imageList: ImageInfo[];
  processedAt: Date;
}

@Injectable()
export class ImageProcessorService {
  private readonly outputRoot = process.env.OUTPUT_DIR || 'output';
  private readonly supportedResolutions = [1024, 800];
  private readonly defaultProcessingOptions: ImageProcessingOptions = {
    fit: 'inside',
    withoutEnlargement: true,
  };

  constructor(private readonly imagesService: ImagesService) {}

  private async ensureDir(dir: string): Promise<void> {
    await fs.mkdir(dir, { recursive: true });
  }

  private md5(buffer: Buffer): string {
    return createHash('md5').update(buffer).digest('hex');
  }

  private async loadImageBuffer(imagePath: string): Promise<Buffer> {
    if (/^https?:\/\//.test(imagePath)) {
      const response = await fetch(imagePath);
      if (!response.ok) {
        throw new Error(`Failed to fetch remote image: ${response.statusText}`);
      }
      return Buffer.from(await response.arrayBuffer());
    }

    return fs.readFile(imagePath);
  }

  private async processImageForResolution(
    buffer: Buffer,
    width: number,
    originalName: string,
    extension: string,
    options: ImageProcessingOptions = this.defaultProcessingOptions,
  ): Promise<ImageInfo> {
    try {
      const image: sharp.Sharp = sharp(buffer);
      const resized: Buffer = await image
        .resize({
          width,
          fit: options.fit,
          withoutEnlargement: options.withoutEnlargement,
        })
        .toBuffer();

      const md5: string = this.md5(resized);
      const outputDir: string = path.join(
        this.outputRoot,
        originalName,
        String(width),
      );
      const fileName: string = `${md5}.${extension}`;
      const finalPath: string = path.join(outputDir, fileName);

      await this.ensureDir(outputDir);
      await fs.writeFile(finalPath, resized);

      return {
        resolution: String(width),
        path: finalPath,
        md5,
      };
    } catch (error) {
      throw new Error(
        `Failed to process image for resolution ${width}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  private async processImage(
    originalPath: string,
    options?: ImageProcessingOptions,
  ): Promise<ProcessedImageInfo> {
    const processingOptions: ImageProcessingOptions = {
      ...this.defaultProcessingOptions,
      ...options,
    };

    const originalName: string = path.parse(originalPath).name;
    const extension: string =
      path.parse(originalPath).ext.replace('.', '') || 'jpg';

    try {
      const buffer: Buffer = await this.loadImageBuffer(originalPath);

      const imageList: ImageInfo[] = await Promise.all(
        this.supportedResolutions.map((width: number) =>
          this.processImageForResolution(
            buffer,
            width,
            originalName,
            extension,
            processingOptions,
          ),
        ),
      );

      const processedInfo: ProcessedImageInfo = {
        originalPath,
        originalName,
        extension,
        imageList,
        processedAt: new Date(),
      };

      for (const imageInfo of imageList) {
        const imageSaved = await this.imagesService.create({
          resolution: imageInfo.resolution,
          path: imageInfo.path,
          md5: imageInfo.md5,
        });

        imageInfo.id = imageSaved.imageId;
      }

      return processedInfo;
    } catch (error) {
      throw new Error(
        `Failed to process image ${originalPath}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async processImageForTask(
    originalPath: string,
    options?: ImageProcessingOptions,
  ): Promise<ImageInfo[]> {
    const processedInfo: ProcessedImageInfo = await this.processImage(
      originalPath,
      options,
    );

    return processedInfo.imageList;
  }
}
