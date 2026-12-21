import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from '../tasks/schemas/task.schema';
import { TaskPriority } from '../tasks/enums/task-priority.enum';
import { TaskStatus } from '../tasks/enums/task-status.enum';
import { User, UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    const usersCount = await this.userModel.countDocuments();
    if (usersCount > 0) {
      this.logger.log('Banco já populado. Seed ignorado.');
      return;
    }

    this.logger.log('Populando banco de dados inicial...');

    const [john, ana, carlos] = await this.userModel.insertMany([
      {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@projectmanager.com',
        jobTitle: 'Tech Lead',
        avatarURL: 'https://i.pravatar.cc/150?img=11',
        xHandle: '@johndoe',
        instagramHandle: '@johndoe.dev',
        linkedinHandle: 'in/johndoe',
      },
      {
        firstName: 'Ana',
        lastName: 'Silva',
        email: 'ana.silva@projectmanager.com',
        jobTitle: 'Backend Developer',
        avatarURL: 'https://i.pravatar.cc/150?img=5',
        linkedinHandle: 'in/anasilva',
      },
      {
        firstName: 'Carlos',
        lastName: 'Souza',
        email: 'carlos.souza@projectmanager.com',
        jobTitle: 'Product Designer',
      },
    ]);

    await this.taskModel.insertMany([
      {
        title: 'Configurar ambiente Docker',
        description: 'Subir API NestJS e banco MongoDB via docker-compose.',
        status: TaskStatus.DONE,
        priority: TaskPriority.HIGH,
        progress: 100,
        createdBy: john._id,
        participants: [john._id, ana._id],
        startDate: new Date('2026-12-16'),
        endDate: new Date('2026-12-18'),
      },
      {
        title: 'Criar módulo de usuários',
        description: 'Implementar CRUD de usuários com validação de e-mail único.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        progress: 70,
        createdBy: john._id,
        participants: [ana._id],
        startDate: new Date('2026-12-18'),
        endDate: new Date('2026-12-21'),
      },
      {
        title: 'Desenhar cards do quadro Kanban',
        description: 'Definir layout dos cards com prioridade, progresso e avatares.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MID,
        progress: 40,
        createdBy: carlos._id,
        participants: [carlos._id, john._id],
        coverURL: 'https://picsum.photos/seed/kanban/600/300',
        startDate: new Date('2026-12-19'),
        endDate: new Date('2026-12-22'),
      },
      {
        title: 'Implementar ações específicas de tarefa',
        description: 'Criar rotas de status, progresso e associação de participantes.',
        status: TaskStatus.TODO,
        priority: TaskPriority.MID,
        progress: 0,
        createdBy: ana._id,
        participants: [ana._id, carlos._id],
        startDate: new Date('2026-12-20'),
        endDate: new Date('2026-12-23'),
      },
      {
        title: 'Documentar rotas no Postman',
        description: 'Exportar collection com cenários de sucesso e erro.',
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        progress: 0,
        createdBy: john._id,
        participants: [john._id],
        startDate: new Date('2026-12-21'),
        endDate: new Date('2026-12-23'),
      },
    ]);

    this.logger.log('Seed concluído: 3 usuários e 5 tarefas criados.');
  }
}
