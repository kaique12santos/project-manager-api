import {
  IsArray,
  IsDateString,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';
import { TaskPriority } from '../enums/task-priority.enum';
import { TaskStatus } from '../enums/task-status.enum';
import { Transform } from 'class-transformer';

export class CreateTaskDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'O título é obrigatório.' })
  title: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'A descrição é obrigatória.' })
  description: string;

  @IsOptional()
  @IsEnum(TaskStatus, {
    message: 'Status inválido. Use: To Do, In Progress ou Done.',
  })
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority, {
    message: 'Prioridade inválida. Use: Low, Mid ou High.',
  })
  priority?: TaskPriority;

  @IsOptional()
  @IsNumber({}, { message: 'O progresso deve ser um número.' })
  @Min(0, { message: 'O progresso mínimo é 0%.' })
  @Max(100, { message: 'O progresso máximo é 100%.' })
  progress?: number;

  @IsMongoId({ message: 'createdBy deve ser um ObjectId válido.' })
  @IsNotEmpty({ message: 'O usuário criador (createdBy) é obrigatório.' })
  createdBy: string;

  @IsOptional()
  @IsArray({ message: 'participants deve ser uma lista de IDs.' })
  @IsMongoId({
    each: true,
    message: 'Todos os IDs em participants devem ser ObjectIds válidos.',
  })
  participants?: string[];

  @IsOptional()
  @IsUrl({}, { message: 'coverURL deve ser uma URL válida.' })
  coverURL?: string;

  @IsDateString({}, { message: 'startDate deve ser uma data ISO válida.' })
  @IsNotEmpty({ message: 'A data de início é obrigatória.' })
  startDate: string;

  @IsDateString({}, { message: 'endDate deve ser uma data ISO válida.' })
  @IsNotEmpty({ message: 'A data de término é obrigatória.' })
  endDate: string;
}
