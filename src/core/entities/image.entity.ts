export class Image {
  constructor(
    readonly resolution: string,
    readonly path: string,
    readonly md5: string,
    readonly createdAt: Date = new Date(),
  ) {}
}
