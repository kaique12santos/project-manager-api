import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TaskPriority } from '../tasks/enums/task-priority.enum';
import { TaskStatus } from '../tasks/enums/task-status.enum';
import { Task, TaskDocument } from '../tasks/schemas/task.schema';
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

    const [john, ana, carlos, mariana, lucas, fernanda, rafael, beatriz] =
      await this.userModel.insertMany([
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
        {
          firstName: 'Mariana',
          lastName: 'Costa',
          email: 'mariana.costa@projectmanager.com',
          jobTitle: 'Frontend Developer',
          avatarURL: 'https://i.pravatar.cc/150?img=9',
          instagramHandle: '@marianacosta.ui',
          linkedinHandle: 'in/marianacosta',
        },
        {
          firstName: 'Lucas',
          lastName: 'Pereira',
          email: 'lucas.pereira@projectmanager.com',
          jobTitle: 'QA Engineer',
          avatarURL: 'https://i.pravatar.cc/150?img=12',
          xHandle: '@lucasp_qa',
        },
        {
          firstName: 'Fernanda',
          lastName: 'Oliveira',
          email: 'fernanda.oliveira@projectmanager.com',
          jobTitle: 'Product Manager',
          avatarURL: 'https://i.pravatar.cc/150?img=20',
          linkedinHandle: 'in/fernandaoliveira',
        },
        {
          firstName: 'Rafael',
          lastName: 'Mendes',
          email: 'rafael.mendes@projectmanager.com',
          jobTitle: 'DevOps Engineer',
        },
        {
          firstName: 'Beatriz',
          lastName: 'Almeida',
          email: 'beatriz.almeida@projectmanager.com',
          jobTitle: 'Fullstack Developer',
          avatarURL: 'https://i.pravatar.cc/150?img=25',
          xHandle: '@bia_dev',
          linkedinHandle: 'in/beatrizalmeida',
        },
      ]);

    await this.taskModel.insertMany([
      {
        title: 'Configurar ambiente Docker',
        description: 'Subir API NestJS e banco MongoDB via docker-compose com healthcheck.',
        status: TaskStatus.DONE,
        priority: TaskPriority.HIGH,
        progress: 100,
        createdBy: john._id,
        participants: [john._id, rafael._id],
        startDate: new Date('2026-12-16'),
        endDate: new Date('2026-12-17'),
      },
      {
        title: 'Modelar coleções no MongoDB',
        description: 'Definir schemas de User e Task no Mongoose com timestamps e índices.',
        status: TaskStatus.DONE,
        priority: TaskPriority.HIGH,
        progress: 100,
        createdBy: ana._id,
        participants: [ana._id, john._id, beatriz._id],
        startDate: new Date('2026-12-16'),
        endDate: new Date('2026-12-18'),
      },
      {
        title: 'Implementar módulo de usuários',
        description: 'Criar CRUD de usuários com validação de DTOs e e-mail único.',
        status: TaskStatus.DONE,
        priority: TaskPriority.MID,
        progress: 100,
        createdBy: ana._id,
        participants: [ana._id],
        startDate: new Date('2026-12-17'),
        endDate: new Date('2026-12-19'),
      },
      {
        title: 'Implementar CRUD de tarefas',
        description: 'Criar endpoints de criação, listagem, busca por ID, atualização e remoção.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        progress: 80,
        createdBy: beatriz._id,
        participants: [beatriz._id, ana._id],
        coverURL: 'https://picsum.photos/seed/tasks-crud/600/300',
        startDate: new Date('2026-12-18'),
        endDate: new Date('2026-12-21'),
      },
      {
        title: 'Criar ações específicas do quadro Kanban',
        description: 'Implementar rotas dedicadas para status, progresso e participantes.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        progress: 60,
        createdBy: john._id,
        participants: [john._id, beatriz._id, lucas._id],
        startDate: new Date('2026-12-19'),
        endDate: new Date('2026-12-22'),
      },
      {
        title: 'Revisar protótipo dos cards no Figma',
        description: 'Alinhar campos retornados pela API com o layout de cards e perfil.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MID,
        progress: 45,
        createdBy: carlos._id,
        participants: [carlos._id, mariana._id, fernanda._id],
        coverURL: 'https://picsum.photos/seed/kanban-ui/600/300',
        startDate: new Date('2026-12-19'),
        endDate: new Date('2026-12-22'),
      },
      {
        title: 'Validar cenários de erro na API',
        description: 'Testar status 400, 404 e 409 para payloads inválidos e IDs inexistentes.',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MID,
        progress: 25,
        createdBy: lucas._id,
        participants: [lucas._id, ana._id],
        startDate: new Date('2026-12-20'),
        endDate: new Date('2026-12-23'),
      },
      {
        title: 'Montar collection de testes no Postman',
        description: 'Organizar pastas de usuários, tarefas e casos de erro para entrega.',
        status: TaskStatus.TODO,
        priority: TaskPriority.MID,
        progress: 0,
        createdBy: lucas._id,
        participants: [lucas._id, fernanda._id],
        startDate: new Date('2026-12-21'),
        endDate: new Date('2026-12-23'),
      },
      {
        title: 'Escrever README técnico do projeto',
        description: 'Documentar execução via Docker, endpoints e decisões de arquitetura.',
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        progress: 0,
        createdBy: fernanda._id,
        participants: [fernanda._id, john._id],
        startDate: new Date('2026-12-21'),
        endDate: new Date('2026-12-23'),
      },
      {
        title: 'Preparar contrato para integração do Frontend',
        description: 'Revisar CORS e formato de resposta das rotas para o Desafio 2.',
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        progress: 0,
        createdBy: mariana._id,
        participants: [mariana._id, carlos._id, rafael._id],
        coverURL: 'https://picsum.photos/seed/frontend-prep/600/300',
        startDate: new Date('2026-12-22'),
        endDate: new Date('2026-12-23'),
      },
    ]);

    this.logger.log('Seed concluído: 8 usuários e 10 tarefas criados.');
  }
}
