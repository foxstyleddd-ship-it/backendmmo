import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsBoolean, IsObject, Min } from 'class-validator';

export class AddItemDto {
  @ApiProperty({ example: 'sword_001' })
  @IsString()
  itemId: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  slotPosition?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isEquipped?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  customData?: any;
}
