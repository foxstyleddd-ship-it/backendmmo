import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Inventory } from '../../inventory/entities/inventory.entity';

@Entity('characters')
export class Character {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 1 })
  level: number;

  @Column({ default: 100 })
  health: number;

  @Column({ default: 100 })
  maxHealth: number;

  @Column({ default: 100 })
  mana: number;

  @Column({ default: 100 })
  maxMana: number;

  @Column({ default: 0 })
  experience: number;

  @Column({ default: 0 })
  gold: number;

  @Column({ default: 'warrior' })
  class: string; // warrior, mage, archer, etc.

  @Column({ type: 'jsonb', nullable: true })
  position: {
    x: number;
    y: number;
    z: number;
    map: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  stats: {
    strength: number;
    agility: number;
    intelligence: number;
    vitality: number;
  };

  @ManyToOne(() => User, (user) => user.characters, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  userId: string;

  @OneToOne(() => Inventory, (inventory) => inventory.character, {
    cascade: true,
  })
  inventory: Inventory;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  lastPlayedAt: Date;
}
