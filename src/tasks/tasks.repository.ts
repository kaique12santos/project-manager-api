import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema';

const USER_PUBLIC_FIELDS = 'firstName lastName email avatarURL';
const POPULATE_USERS = [
  { path: 'createdBy', select: USER_PUBLIC_FIELDS },
  { path: 'participants', select: USER_PUBLIC_FIELDS },
];

@Injectable()
export class TasksRepository {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
  ) {}

  async create(data: CreateTaskDto): Promise<TaskDocument> {
    const created = await this.taskModel.create(data);
    return created.populate(POPULATE_USERS);
  }

  findAll(): Promise<TaskDocument[]> {
    return this.taskModel
      .find()
      .populate(POPULATE_USERS)
      .sort({ createdAt: -1 })
      .exec();
  }

  findById(id: string): Promise<TaskDocument | null> {
    return this.taskModel.findById(id).populate(POPULATE_USERS).exec();
  }

  update(
    id: string,
    data: Partial<UpdateTaskDto>,
  ): Promise<TaskDocument | null> {
    return this.taskModel
      .findByIdAndUpdate(id, data, { new: true, runValidators: true })
      .populate(POPULATE_USERS)
      .exec();
  }

  delete(id: string): Promise<TaskDocument | null> {
    return this.taskModel.findByIdAndDelete(id).exec();
  }
}
