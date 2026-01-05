import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from './entities/inventory.entity';
import { InventoryItem } from './entities/inventory-item.entity';
import { ItemsService } from '../items/items.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory-item.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private inventoryRepository: Repository<Inventory>,
    @InjectRepository(InventoryItem)
    private inventoryItemRepository: Repository<InventoryItem>,
    private itemsService: ItemsService,
  ) {}

  async findByCharacterId(characterId: string): Promise<Inventory> {
    const inventory = await this.inventoryRepository.findOne({
      where: { characterId },
      relations: ['items', 'items.item'],
    });

    if (!inventory) {
      throw new NotFoundException(`Inventory for character ${characterId} not found`);
    }

    return inventory;
  }

  async addItem(characterId: string, addItemDto: AddItemDto): Promise<InventoryItem> {
    const inventory = await this.findByCharacterId(characterId);
    const item = await this.itemsService.findByItemId(addItemDto.itemId);

    // Check if inventory has space
    const currentItemCount = inventory.items?.length || 0;
    if (currentItemCount >= inventory.maxSlots) {
      throw new BadRequestException('Inventory is full');
    }

    // Check if item already exists in inventory (for stackable items)
    const existingItem = inventory.items?.find(
      (invItem) => invItem.itemId === item.id && !invItem.isEquipped,
    );

    if (existingItem && item.maxStack > 1) {
      // Stack the item
      existingItem.quantity += addItemDto.quantity;
      return this.inventoryItemRepository.save(existingItem);
    }

    // Create new inventory item
    const inventoryItem = this.inventoryItemRepository.create({
      inventoryId: inventory.id,
      itemId: item.id,
      quantity: addItemDto.quantity,
      slotPosition: addItemDto.slotPosition,
      isEquipped: addItemDto.isEquipped || false,
      customData: addItemDto.customData,
    });

    return this.inventoryItemRepository.save(inventoryItem);
  }

  async removeItem(characterId: string, inventoryItemId: string): Promise<void> {
    const inventory = await this.findByCharacterId(characterId);

    const inventoryItem = await this.inventoryItemRepository.findOne({
      where: { id: inventoryItemId, inventoryId: inventory.id },
    });

    if (!inventoryItem) {
      throw new NotFoundException('Item not found in inventory');
    }

    await this.inventoryItemRepository.remove(inventoryItem);
  }

  async updateItem(
    characterId: string,
    inventoryItemId: string,
    updateDto: UpdateInventoryItemDto,
  ): Promise<InventoryItem> {
    const inventory = await this.findByCharacterId(characterId);

    const inventoryItem = await this.inventoryItemRepository.findOne({
      where: { id: inventoryItemId, inventoryId: inventory.id },
      relations: ['item'],
    });

    if (!inventoryItem) {
      throw new NotFoundException('Item not found in inventory');
    }

    Object.assign(inventoryItem, updateDto);
    return this.inventoryItemRepository.save(inventoryItem);
  }

  async getInventoryItem(characterId: string, inventoryItemId: string): Promise<InventoryItem> {
    const inventory = await this.findByCharacterId(characterId);

    const inventoryItem = await this.inventoryItemRepository.findOne({
      where: { id: inventoryItemId, inventoryId: inventory.id },
      relations: ['item'],
    });

    if (!inventoryItem) {
      throw new NotFoundException('Item not found in inventory');
    }

    return inventoryItem;
  }
}
