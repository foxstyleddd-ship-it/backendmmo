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
import { InventoryService } from './inventory.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory-item.dto';

@ApiTags('Inventory')
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('character/:characterId')
  @ApiOperation({ summary: 'Get character inventory' })
  getInventory(@Param('characterId') characterId: string) {
    return this.inventoryService.findByCharacterId(characterId);
  }

  @Post('character/:characterId/items')
  @ApiOperation({ summary: 'Add item to inventory' })
  addItem(
    @Param('characterId') characterId: string,
    @Body() addItemDto: AddItemDto,
  ) {
    return this.inventoryService.addItem(characterId, addItemDto);
  }

  @Get('character/:characterId/items/:itemId')
  @ApiOperation({ summary: 'Get specific inventory item' })
  getItem(
    @Param('characterId') characterId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.inventoryService.getInventoryItem(characterId, itemId);
  }

  @Patch('character/:characterId/items/:itemId')
  @ApiOperation({ summary: 'Update inventory item' })
  updateItem(
    @Param('characterId') characterId: string,
    @Param('itemId') itemId: string,
    @Body() updateDto: UpdateInventoryItemDto,
  ) {
    return this.inventoryService.updateItem(characterId, itemId, updateDto);
  }

  @Delete('character/:characterId/items/:itemId')
  @ApiOperation({ summary: 'Remove item from inventory' })
  removeItem(
    @Param('characterId') characterId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.inventoryService.removeItem(characterId, itemId);
  }
}
