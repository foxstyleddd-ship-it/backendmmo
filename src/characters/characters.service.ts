import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Character } from './entities/character.entity';
import { Inventory } from '../inventory/entities/inventory.entity';
import { CreateCharacterDto } from './dto/create-character.dto';
import { UpdateCharacterDto } from './dto/update-character.dto';

@Injectable()
export class CharactersService {
  constructor(
    @InjectRepository(Character)
    private charactersRepository: Repository<Character>,
    @InjectRepository(Inventory)
    private inventoryRepository: Repository<Inventory>,
  ) {}

  async create(createCharacterDto: CreateCharacterDto): Promise<Character> {
    // Default stats if not provided
    const defaultStats = {
      strength: 10,
      agility: 10,
      intelligence: 10,
      vitality: 10,
    };

    const defaultPosition = {
      x: 0,
      y: 0,
      z: 0,
      map: 'starter_zone',
    };

    const character = this.charactersRepository.create({
      ...createCharacterDto,
      stats: createCharacterDto.stats || defaultStats,
      position: createCharacterDto.position || defaultPosition,
      level: createCharacterDto.level || 1,
    });

    const savedCharacter = await this.charactersRepository.save(character);

    // Create inventory for the character
    const inventory = this.inventoryRepository.create({
      characterId: savedCharacter.id,
      maxSlots: 50,
    });
    await this.inventoryRepository.save(inventory);

    return savedCharacter;
  }

  async findAll(): Promise<Character[]> {
    return this.charactersRepository.find({
      relations: ['user', 'inventory'],
    });
  }

  async findOne(id: string): Promise<Character> {
    const character = await this.charactersRepository.findOne({
      where: { id },
      relations: ['user', 'inventory', 'inventory.items', 'inventory.items.item'],
    });

    if (!character) {
      throw new NotFoundException(`Character with ID ${id} not found`);
    }

    return character;
  }

  async findByUserId(userId: string): Promise<Character[]> {
    return this.charactersRepository.find({
      where: { userId },
      relations: ['inventory'],
    });
  }

  async update(id: string, updateCharacterDto: UpdateCharacterDto): Promise<Character> {
    const character = await this.findOne(id);
    Object.assign(character, updateCharacterDto);
    return this.charactersRepository.save(character);
  }

  async remove(id: string): Promise<void> {
    const character = await this.findOne(id);
    await this.charactersRepository.remove(character);
  }

  async updatePosition(
    id: string,
    position: { x: number; y: number; z: number; map: string },
  ): Promise<Character> {
    const character = await this.findOne(id);
    character.position = position;
    return this.charactersRepository.save(character);
  }

  async updateLastPlayed(id: string): Promise<void> {
    await this.charactersRepository.update(id, { lastPlayedAt: new Date() });
  }
}
