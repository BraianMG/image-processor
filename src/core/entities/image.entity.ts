export class Image {
  readonly id?: string;
  readonly resolution: string;
  readonly path: string;
  readonly md5: string;
  readonly createdAt?: Date;
  readonly updatedAt?: Date;

  constructor(
    resolution: string,
    path: string,
    md5: string,
    props?: {
      id?: string;
      createdAt?: Date;
      updatedAt?: Date;
    },
  ) {
    this.id = props?.id;
    this.resolution = resolution;
    this.path = path;
    this.md5 = md5;
    this.createdAt = props?.createdAt;
    this.updatedAt = props?.updatedAt;
  }
}
