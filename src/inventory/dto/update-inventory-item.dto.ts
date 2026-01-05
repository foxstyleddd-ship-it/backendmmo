import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsBoolean, IsObject, Min } from 'class-validator';

export class UpdateInventoryItemDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  quantity?: number;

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
