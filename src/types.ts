/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'child' | 'parent' | 'teacher';

export interface AvatarConfig {
  name: string;
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  skinTone: string;
  clothingStyle: string;
  accessory: string;
}

export type MascotEvolution = 'sedentario' | 'activo' | 'explorador' | 'entrenador' | 'leyenda';

export interface MascotStats {
  id: string;
  name: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  energy: number;
  happiness: number;
  evolution: MascotEvolution;
  lastFed?: string;
  lastPlayed?: string;
}

export interface NotificationSettings {
  general: boolean;
  activityReminders: boolean;
  nearbyCreatures: boolean;
  dailyChallenges: boolean;
  mascotEvolution: boolean;
}

export interface Device {
  id: string;
  name: string;
  type: 'phone' | 'watch' | 'band' | 'service';
  connected: boolean;
  lastSync?: string;
  icon?: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  age?: number;
  grade?: string;
  school?: string;
  avatar?: AvatarConfig;
  avatarConfig?: any; // Keeping this for backward compatibility with existing components
  avatarName?: string;
  level: number;
  points: number;
  totalKm: number;
  totalMinutes: number;
  classId?: string;
  mascot?: MascotStats;
  notificationSettings?: NotificationSettings;
  privacySettings?: PrivacySettings;
  linkedDevices?: Device[];
}

export interface PrivacySettings {
  shareLocation: boolean;
  saveActivity: boolean;
  showInRankings: boolean;
  schoolConnections: boolean;
}

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface Creature {
  id: string;
  name: string;
  type: string;
  rarity: Rarity;
  points: number;
  imageUrl: string;
  position?: { lat: number; lng: number };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  badgeUrl: string;
  pointsReward: number;
  type: 'distance' | 'time' | 'captures' | 'streak';
  threshold: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly';
  targetKm: number;
  targetMinutes: number;
  pointsReward: number;
}
