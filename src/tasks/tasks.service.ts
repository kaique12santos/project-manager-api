import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersRepository } from '../users/users.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UpdateTaskParticipantsDto } from './dto/update-task-participants.dto';
import { UpdateTaskProgressDto } from './dto/update-task-progress.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { TasksRepository } from './tasks.repository';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  private validateDates(startDate: Date, endDate: Date): void {
    if (endDate < startDate) {
      throw new BadRequestException(
        'A data de término (endDate) deve ser igual ou posterior à data de início (startDate).',
      );
    }
  }

  private async validateParticipants(participantIds: string[]): Promise<string[]> {
    const uniqueIds = [...new Set(participantIds)];

    if (uniqueIds.length === 0) {
      return [];
    }

    const foundUsers = await this.usersRepository.findByIds(uniqueIds);

    if (foundUsers.length !== uniqueIds.length) {
      throw new NotFoundException(
        'Um ou mais usuários informados em participants não existem.',
      );
    }

    return uniqueIds;
  }

  async create(createTaskDto: CreateTaskDto) {
    this.validateDates(
      new Date(createTaskDto.startDate),
      new Date(createTaskDto.endDate),
    );

    const creator = await this.usersRepository.findById(
      createTaskDto.createdBy,
    );
    if (!creator) {
      throw new NotFoundException(
        'Usuário criador (createdBy) não encontrado.',
      );
    }

    const participants = createTaskDto.participants
      ? await this.validateParticipants(createTaskDto.participants)
      : [];

    return this.tasksRepository.create({
      ...createTaskDto,
      participants,
    });
  }

  findAll() {
    return this.tasksRepository.findAll();
  }

  async findOne(id: string) {
    const task = await this.tasksRepository.findById(id);

    if (!task) {
      throw new NotFoundException('Tarefa não encontrada.');
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    const existingTask = await this.findOne(id);

    if (updateTaskDto.startDate || updateTaskDto.endDate) {
      const startDate = updateTaskDto.startDate
        ? new Date(updateTaskDto.startDate)
        : existingTask.startDate;
      const endDate = updateTaskDto.endDate
        ? new Date(updateTaskDto.endDate)
        : existingTask.endDate;

      this.validateDates(startDate, endDate);
    }

    const payload: UpdateTaskDto = { ...updateTaskDto };

    if (updateTaskDto.participants) {
      payload.participants = await this.validateParticipants(
        updateTaskDto.participants,
      );
    }

    return this.tasksRepository.update(id, payload);
  }

  async remove(id: string) {
    const deleted = await this.tasksRepository.delete(id);

    if (!deleted) {
      throw new NotFoundException('Tarefa não encontrada.');
    }

    return { message: 'Tarefa removida com sucesso.' };
  }

  async updateStatus(id: string, dto: UpdateTaskStatusDto) {
    const updated = await this.tasksRepository.update(id, {
      status: dto.status,
    });

    if (!updated) {
      throw new NotFoundException('Tarefa não encontrada.');
    }

    return updated;
  }

  async updateProgress(id: string, dto: UpdateTaskProgressDto) {
    const updated = await this.tasksRepository.update(id, {
      progress: dto.progress,
    });

    if (!updated) {
      throw new NotFoundException('Tarefa não encontrada.');
    }

    return updated;
  }

  async updateParticipants(id: string, dto: UpdateTaskParticipantsDto) {
    await this.findOne(id);

    const uniqueParticipants = await this.validateParticipants(
      dto.participants,
    );

    return this.tasksRepository.update(id, {
      participants: uniqueParticipants,
    });
  }
}
