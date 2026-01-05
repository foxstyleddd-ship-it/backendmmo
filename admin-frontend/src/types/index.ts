export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Character {
  id: string;
  name: string;
  level: number;
  class: string;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  experience: number;
  gold: number;
  userId: string;
  isActive: boolean;
}

export interface Item {
  id: string;
  itemId: string;
  name: string;
  description?: string;
  type: string;
  rarity: string;
  maxStack: number;
  value: number;
  level: number;
}

export interface InventoryItem {
  id: string;
  itemId: string;
  quantity: number;
  slotPosition?: number;
  isEquipped: boolean;
  item: Item;
}
