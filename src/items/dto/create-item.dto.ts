import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsEnum, IsOptional, IsObject, IsBoolean, Min } from 'class-validator';
import { ItemType, ItemRarity } from '../entities/item.entity';

export class CreateItemDto {
  @ApiProperty({ example: 'sword_001' })
  @IsString()
  itemId: string;

  @ApiProperty({ example: 'Iron Sword' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'A basic iron sword' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: ItemType })
  @IsEnum(ItemType)
  type: ItemType;

  @ApiProperty({ enum: ItemRarity })
  @IsEnum(ItemRarity)
  rarity: ItemRarity;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  maxStack: number;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @Min(0)
  value: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  level: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  stats?: {
    damage?: number;
    armor?: number;
    strength?: number;
    agility?: number;
    intelligence?: number;
    vitality?: number;
  };

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  iconUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  modelUrl?: string;

  @ApiProperty({ example: true })
  @IsOptional()
  @IsBoolean()
  isTradeable?: boolean;
}
