import type { Player } from '@/types/game';

const PLAYER_COLORS = [
  '#ef4444', // Red
  '#3b82f6', // Blue
  '#22c55e', // Green
  '#f59e0b', // Yellow
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#f97316', // Orange
  '#06b6d4', // Cyan
  '#84cc16', // Lime
  '#f43f5e', // Rose
  '#6366f1', // Indigo
  '#14b8a6', // Teal
  '#a855f7', // Violet
  '#eab308', // Amber
  '#10b981', // Emerald
  '#6b7280', // Gray
];

const RIBBON_SHAPES: Array<Player['ribbonShape']> = [
  'rounded',
  'square', 
  'slash',
  'bookmark',
  'diamond',
  'hexagon'
];

export function getDefaultPlayers(): Player[] {
  return [
    {
      id: 'player-1',
      name: 'Player 1',
      color: PLAYER_COLORS[0],
      ribbonShape: RIBBON_SHAPES[0],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
    {
      id: 'player-2',
      name: 'Player 2',
      color: PLAYER_COLORS[1],
      ribbonShape: RIBBON_SHAPES[1],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
    {
      id: 'player-3',
      name: 'Player 3',
      color: PLAYER_COLORS[2],
      ribbonShape: RIBBON_SHAPES[2],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
    {
      id: 'player-4',
      name: 'Player 4',
      color: PLAYER_COLORS[3],
      ribbonShape: RIBBON_SHAPES[3],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
  ];
}

export { PLAYER_COLORS, RIBBON_SHAPES };