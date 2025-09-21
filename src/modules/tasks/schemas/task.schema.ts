import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Image } from '../../../modules/images/schemas/image.schema';

export type TaskDocument = HydratedDocument<Task>;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  originalPath: string;

  @Prop({ required: true })
  status: string;

  @Prop({ required: true })
  price: number;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: Image.name }],
  })
  images: mongoose.Types.ObjectId[];
}

export const TaskSchema = SchemaFactory.createForClass(Task);
