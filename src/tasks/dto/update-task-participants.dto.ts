import { IsArray, IsMongoId } from 'class-validator';

export class UpdateTaskParticipantsDto {
  @IsArray({ message: 'participants deve ser uma lista de IDs.' })
  @IsMongoId({
    each: true,
    message: 'Todos os IDs em participants devem ser ObjectIds válidos.',
  })
  participants: string[];
}
