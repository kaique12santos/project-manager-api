import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  firstName: string;

  @Prop({ required: true, trim: true })
  lastName: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ trim: true })
  jobTitle?: string;

  @Prop({ trim: true })
  avatarURL?: string;

  @Prop({ trim: true })
  xHandle?: string;

  @Prop({ trim: true })
  instagramHandle?: string;

  @Prop({ trim: true })
  linkedinHandle?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
