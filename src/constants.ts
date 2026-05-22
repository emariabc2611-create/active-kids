import { Creature, Achievement, Challenge } from './types';

export const CREATURES: Creature[] = [
  { id: '1', name: 'Zarpitas de Fuego', type: 'Fuego', rarity: 'common', points: 10, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=fire1' },
  { id: '2', name: 'Hojita Veloz', type: 'Planta', rarity: 'common', points: 10, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=leaf1' },
  { id: '7', name: 'Semillita', type: 'Planta', rarity: 'common', points: 12, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=leaf2' },
  { id: '8', name: 'Brasitas', type: 'Fuego', rarity: 'common', points: 15, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=fire2' },
  
  { id: '3', name: 'Burbujin', type: 'Agua', rarity: 'uncommon', points: 25, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=water1' },
  { id: '9', name: 'Gota Salada', type: 'Agua', rarity: 'uncommon', points: 30, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=water2' },
  { id: '10', name: 'Piedrita Rodante', type: 'Tierra', rarity: 'uncommon', points: 35, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=earth1' },
  
  { id: '4', name: 'Rayo Loco', type: 'Eléctrico', rarity: 'rare', points: 60, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=electric1' },
  { id: '11', name: 'Chispita', type: 'Eléctrico', rarity: 'rare', points: 75, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=electric2' },
  { id: '12', name: 'Viento Helado', type: 'Hielo', rarity: 'rare', points: 80, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ice1' },
  
  { id: '5', name: 'Neblina Mística', type: 'Fantasma', rarity: 'epic', points: 120, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ghost1' },
  { id: '13', name: 'Sombra Nocturna', type: 'Fantasma', rarity: 'epic', points: 150, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ghost2' },
  { id: '14', name: 'Metalúrgico', type: 'Acero', rarity: 'epic', points: 200, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=steel1' },
  
  { id: '6', name: 'Dragón de Cristal', type: 'Dragón', rarity: 'legendary', points: 500, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=dragon1' },
  { id: '15', name: 'Fénix Dorado', type: 'Fuego', rarity: 'legendary', points: 750, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=bird1' },
  { id: '16', name: 'Titán Oceánico', type: 'Agua', rarity: 'legendary', points: 1000, imageUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=ocean1' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Primer Kilómetro',
    description: '¡Has recorrido tu primer kilómetro!',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=km1',
    pointsReward: 50,
    type: 'distance',
    threshold: 1
  },
  {
    id: 'a2',
    title: 'Caminante Incansable',
    description: 'Has recorrido 10 km en total.',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=km10',
    pointsReward: 200,
    type: 'distance',
    threshold: 10
  },
  {
    id: 'a3',
    title: 'Minuto de Oro',
    description: '¡Has completado 60 minutos activos!',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=time60',
    pointsReward: 50,
    type: 'time',
    threshold: 60
  },
  {
    id: 'a4',
    title: 'Deportista Estrella',
    description: 'Has completado 500 minutos activos.',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=time500',
    pointsReward: 500,
    type: 'time',
    threshold: 500
  },
  {
    id: 'a5',
    title: 'Capturador Novato',
    description: 'Has capturado tu primera criatura.',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=cap1',
    pointsReward: 50,
    type: 'captures',
    threshold: 1
  },
  {
    id: 'a6',
    title: 'Capturador Experto',
    description: 'Has capturado 20 criaturas.',
    badgeUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=cap20',
    pointsReward: 1000,
    type: 'captures',
    threshold: 20
  },
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'Paseo Matutino',
    description: 'Camina 0.5 km antes del mediodía.',
    type: 'daily',
    targetKm: 0.5,
    targetMinutes: 0,
    pointsReward: 20
  },
  {
    id: 'c2',
    title: 'Super Semana',
    description: 'Camina 5 km esta semana.',
    type: 'weekly',
    targetKm: 5.0,
    targetMinutes: 0,
    pointsReward: 100
  },
  {
    id: 'c3',
    title: 'Hora de Juego',
    description: 'Juega 60 min de forma activa.',
    type: 'daily',
    targetKm: 0,
    targetMinutes: 60,
    pointsReward: 50
  },
];
