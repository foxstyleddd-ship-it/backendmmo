import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Inventory } from './inventory.entity';
import { Item } from '../../items/entities/item.entity';

@Entity('inventory_items')
export class InventoryItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Inventory, (inventory) => inventory.items, {
    onDelete: 'CASCADE',
  })
  inventory: Inventory;

  @Column()
  inventoryId: string;

  @ManyToOne(() => Item, { eager: true })
  @JoinColumn()
  item: Item;

  @Column()
  itemId: string;

  @Column({ default: 1 })
  quantity: number;

  @Column({ nullable: true })
  slotPosition: number;

  @Column({ default: false })
  isEquipped: boolean;

  @Column({ type: 'jsonb', nullable: true })
  customData: any; // For item-specific data (durability, enchantments, etc.)

  @CreateDateColumn()
  createdAt: Date;
}
