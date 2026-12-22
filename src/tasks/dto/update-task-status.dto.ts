import { IsEnum, IsNotEmpty } from 'class-validator';
import { TaskStatus } from '../enums/task-status.enum';

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus, {
    message: 'Status inválido. Use: To Do, In Progress ou Done.',
  })
  @IsNotEmpty()
  status: TaskStatus;
}
