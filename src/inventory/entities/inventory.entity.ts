import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Character } from '../../characters/entities/character.entity';
import { InventoryItem } from './inventory-item.entity';

@Entity('inventories')
export class Inventory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Character, (character) => character.inventory, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  character: Character;

  @Column()
  characterId: string;

  @Column({ default: 50 })
  maxSlots: number;

  @OneToMany(() => InventoryItem, (item) => item.inventory, { cascade: true })
  items: InventoryItem[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
