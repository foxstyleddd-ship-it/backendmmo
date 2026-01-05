import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@ApiTags('Items')
@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new item template' })
  create(@Body() createItemDto: CreateItemDto) {
    return this.itemsService.create(createItemDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all item templates' })
  findAll() {
    return this.itemsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get item template by ID' })
  findOne(@Param('id') id: string) {
    return this.itemsService.findOne(id);
  }

  @Get('itemId/:itemId')
  @ApiOperation({ summary: 'Get item template by itemId' })
  findByItemId(@Param('itemId') itemId: string) {
    return this.itemsService.findByItemId(itemId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update item template' })
  update(@Param('id') id: string, @Body() updateItemDto: UpdateItemDto) {
    return this.itemsService.update(id, updateItemDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete item template' })
  remove(@Param('id') id: string) {
    return this.itemsService.remove(id);
  }
}
