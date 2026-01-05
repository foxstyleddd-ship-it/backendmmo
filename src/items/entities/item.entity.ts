import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ItemType {
  WEAPON = 'weapon',
  ARMOR = 'armor',
  CONSUMABLE = 'consumable',
  MATERIAL = 'material',
  QUEST = 'quest',
}

export enum ItemRarity {
  COMMON = 'common',
  UNCOMMON = 'uncommon',
  RARE = 'rare',
  EPIC = 'epic',
  LEGENDARY = 'legendary',
}

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  itemId: string; // Unique identifier for the item template

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: ItemType,
    default: ItemType.MATERIAL,
  })
  type: ItemType;

  @Column({
    type: 'enum',
    enum: ItemRarity,
    default: ItemRarity.COMMON,
  })
  rarity: ItemRarity;

  @Column({ default: 1 })
  maxStack: number;

  @Column({ default: 0 })
  value: number; // Gold value

  @Column({ default: 1 })
  level: number; // Required level

  @Column({ type: 'jsonb', nullable: true })
  stats: {
    damage?: number;
    armor?: number;
    strength?: number;
    agility?: number;
    intelligence?: number;
    vitality?: number;
  };

  @Column({ nullable: true })
  iconUrl: string;

  @Column({ nullable: true })
  modelUrl: string; // For Unreal Engine asset reference

  @Column({ default: true })
  isTradeable: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
