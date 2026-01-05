import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsObject, Min } from 'class-validator';

export class CreateCharacterDto {
  @ApiProperty({ example: 'DragonSlayer' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'warrior' })
  @IsString()
  class: string;

  @ApiProperty({ example: 'user-uuid-here' })
  @IsString()
  userId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  level?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  position?: {
    x: number;
    y: number;
    z: number;
    map: string;
  };

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  stats?: {
    strength: number;
    agility: number;
    intelligence: number;
    vitality: number;
  };
}
