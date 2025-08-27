export interface Player {
  id: string;
  name: string;
  color: string;
  ribbonShape: 'rounded' | 'square' | 'slash' | 'bookmark' | 'diamond' | 'hexagon';
  cash: number;
  position: number;
  inJail: boolean;
  jailTurns: number;
  bankrupt: boolean;
  netWorth: number;
  lastNetWorthChange: number;
}

export interface Property {
  id: string;
  name: string;
  type: 'street' | 'railroad' | 'utility' | 'special';
  position: number;
  price?: number;
  rent?: number[];
  mortgageValue?: number;
  color?: string;
  ownerId?: string;
  mortgaged: boolean;
  houses: number;
  hotels: number;
  timesLandedOn: number;
  totalEarned: number;
  houseCost?: number;
  hotelCost?: number;
}

export interface Card {
  id: string;
  type: 'chance' | 'community';
  title: string;
  description: string;
  action: {
    type: 'move' | 'pay' | 'collect' | 'jail' | 'card' | 'property';
    value?: number;
    target?: string;
  };
  enabled: boolean;
  customImage?: string;
}

export interface GameState {
  id: string;
  phase: 'setup' | 'playing' | 'ended';
  turn: number;
  round: number;
  lastRoll?: number[];
  doublesCount: number;
  housesRemaining: number;
  hotelsRemaining: number;
  auctionInProgress?: {
    propertyId: string;
    currentBid: number;
    highestBidder?: string;
  };
}

export interface BoardConfiguration {
  id: string;
  name: string;
  properties: Property[];
  corners: {
    go: string;
    jail: string;
    freeParking: string;
    goToJail: string;
  };
  currency: {
    symbol: string;
    name: string;
  };
  cards: {
    chance: Card[];
    community: Card[];
  };
}

export interface GameSettings {
  goSalary: number;
  goBonus: number;
  initialCash: number;
  jailRentCollection: number;
  jailFee: number;
  freeParkingBonus: number;
  mortgageInterest: number;
  roundLimit: number;
  manualDice: boolean;
  initialProperties: number;
  propertyAcquisition: 'auction' | 'pass';
  hotelPlacement: boolean;
  quickBankruptcy: boolean;
  speedDie: boolean;
  hotelsAvailable: number;
  housesAvailable: number;
}

export interface TradeOffer {
  playerId: string;
  properties: string[];
  cash: number;
}

export interface GameAction {
  type: string;
  playerId: string;
  timestamp: number;
  data: any;
}

export enum GameModes {
  NORMAL = 'normal',
  MORTGAGE = 'mortgage',
  UNMORTGAGE = 'unmortgage',
  BUILD = 'build',
  DEMOLISH = 'demolish'
}