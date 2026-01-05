import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { ItemsService } from './items/items.service';
import { CharactersService } from './characters/characters.service';
import { ItemType, ItemRarity } from './items/entities/item.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const usersService = app.get(UsersService);
  const itemsService = app.get(ItemsService);
  const charactersService = app.get(CharactersService);

  console.log('🌱 Starting database seed...');

  try {
    // Create admin user
    const admin = await usersService.create({
      username: 'admin',
      email: 'admin@mmorpg.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('✅ Admin user created');

    // Create test player
    const player = await usersService.create({
      username: 'testplayer',
      email: 'player@mmorpg.com',
      password: 'player123',
      role: 'player',
    });
    console.log('✅ Test player created');

    // Create sample items
    const items = [
      {
        itemId: 'sword_iron_001',
        name: 'Iron Sword',
        description: 'A basic iron sword for beginners',
        type: ItemType.WEAPON,
        rarity: ItemRarity.COMMON,
        maxStack: 1,
        value: 50,
        level: 1,
        stats: { damage: 10, strength: 2 },
        isTradeable: true,
      },
      {
        itemId: 'sword_steel_001',
        name: 'Steel Sword',
        description: 'A well-crafted steel sword',
        type: ItemType.WEAPON,
        rarity: ItemRarity.UNCOMMON,
        maxStack: 1,
        value: 200,
        level: 5,
        stats: { damage: 25, strength: 5 },
        isTradeable: true,
      },
      {
        itemId: 'armor_leather_001',
        name: 'Leather Armor',
        description: 'Basic leather armor',
        type: ItemType.ARMOR,
        rarity: ItemRarity.COMMON,
        maxStack: 1,
        value: 80,
        level: 1,
        stats: { armor: 15, vitality: 3 },
        isTradeable: true,
      },
      {
        itemId: 'potion_health_001',
        name: 'Health Potion',
        description: 'Restores 50 HP',
        type: ItemType.CONSUMABLE,
        rarity: ItemRarity.COMMON,
        maxStack: 99,
        value: 10,
        level: 1,
        isTradeable: true,
      },
      {
        itemId: 'potion_mana_001',
        name: 'Mana Potion',
        description: 'Restores 50 MP',
        type: ItemType.CONSUMABLE,
        rarity: ItemRarity.COMMON,
        maxStack: 99,
        value: 10,
        level: 1,
        isTradeable: true,
      },
      {
        itemId: 'sword_legendary_001',
        name: 'Excalibur',
        description: 'The legendary sword of kings',
        type: ItemType.WEAPON,
        rarity: ItemRarity.LEGENDARY,
        maxStack: 1,
        value: 10000,
        level: 50,
        stats: { damage: 150, strength: 50, intelligence: 20 },
        isTradeable: false,
      },
    ];

    for (const item of items) {
      await itemsService.create(item);
    }
    console.log(`✅ Created ${items.length} items`);

    // Create test characters
    const character1 = await charactersService.create({
      name: 'DragonSlayer',
      class: 'warrior',
      userId: player.id,
      level: 10,
      stats: {
        strength: 25,
        agility: 15,
        intelligence: 10,
        vitality: 30,
      },
      position: {
        x: 100,
        y: 200,
        z: 50,
        map: 'forest_zone',
      },
    });
    console.log('✅ Test character created');

    const character2 = await charactersService.create({
      name: 'MysticMage',
      class: 'mage',
      userId: player.id,
      level: 8,
      stats: {
        strength: 10,
        agility: 12,
        intelligence: 35,
        vitality: 20,
      },
    });
    console.log('✅ Second test character created');

    console.log('\n✨ Database seed completed successfully!');
    console.log('\n📝 Test credentials:');
    console.log('  Admin: admin / admin123');
    console.log('  Player: testplayer / player123');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }

  await app.close();
}

seed();
