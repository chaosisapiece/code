import { useState, useEffect } from 'react';
import { Animated } from 'react-native';
import { GameModes, type Player, type Property, type GameState, type TradeOffer } from '@/types/game';
import { getDefaultBoard } from '@/data/defaultBoard';
import { getDefaultPlayers } from '@/data/defaultPlayers';

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    id: 'game-1',
    phase: 'playing',
    turn: 1,
    round: 1,
    doublesCount: 0,
    housesRemaining: 30,
    hotelsRemaining: 12,
  });

  const [players, setPlayers] = useState<Player[]>(getDefaultPlayers());
  const [properties, setProperties] = useState<Property[]>(getDefaultBoard().properties);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [gameMode, setGameMode] = useState<GameModes>(GameModes.NORMAL);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [tradingPlayers, setTradingPlayers] = useState<{ giver: Player; receiver: Player } | null>(null);
  const [hasRolled, setHasRolled] = useState(false);
  const [showPropertyAction, setShowPropertyAction] = useState(false);
  const animatedPosition = new Animated.Value(0);

  const currentPlayer = players[currentPlayerIndex];

  const initializeGame = (gamePlayers: Player[]) => {
    setPlayers(gamePlayers);
    setCurrentPlayerIndex(0);
    setGameState({
      id: 'game-1',
      phase: 'playing',
      turn: 1,
      round: 1,
      doublesCount: 0,
      housesRemaining: 30,
      hotelsRemaining: 12,
    });
    setProperties(getDefaultBoard().properties);
    setGameMode(GameModes.NORMAL);
    setHasRolled(false);
    setShowPropertyAction(false);
    setSelectedProperty(null);
    setTradingPlayers(null);
  };

  const rollDice = () => {
    if (hasRolled) return;
    
    const die1 = Math.floor(Math.random() * 6) + 1;
    const die2 = Math.floor(Math.random() * 6) + 1;
    const total = die1 + die2;
    const isDoubles = die1 === die2;

    setGameState(prev => ({
      ...prev,
      lastRoll: [die1, die2],
      doublesCount: isDoubles ? prev.doublesCount + 1 : 0,
    }));

    setHasRolled(true);

    // Move player
    movePlayerAnimated(currentPlayer.id, total);

    // Handle doubles and jail logic
    if (isDoubles && gameState.doublesCount >= 2) {
      // Go to jail on third doubles
      sendPlayerToJail(currentPlayer.id);
      setHasRolled(false);
    } else if (!isDoubles) {
      // End turn if not doubles
      setTimeout(() => {
        setHasRolled(false);
      }, 2000);
    }
  };

  const movePlayerAnimated = (playerId: string, spaces: number) => {
    setPlayers(prev => prev.map(player => {
      if (player.id === playerId) {
        const newPosition = (player.position + spaces) % 40;
        const passedGo = player.position + spaces >= 40;
        
        // Trigger property action after movement
        setTimeout(() => {
          const landedProperty = properties.find(p => p.position === newPosition);
          if (landedProperty) {
            setSelectedProperty(landedProperty);
            setShowPropertyAction(true);
          }
        }, 1000);
        
        return {
          ...player,
          position: newPosition,
          cash: passedGo ? player.cash + 200 : player.cash, // GO salary
        };
      }
      return player;
    }));
  };

  const sendPlayerToJail = (playerId: string) => {
    setPlayers(prev => prev.map(player => {
      if (player.id === playerId) {
        return {
          ...player,
          position: 10, // Jail position
          inJail: true,
          jailTurns: 0,
        };
      }
      return player;
    }));
  };

  const endTurn = () => {
    setHasRolled(false);
    setShowPropertyAction(false);
    setSelectedProperty(null);
    
    setCurrentPlayerIndex(prev => {
      const nextIndex = (prev + 1) % players.length;
      if (nextIndex === 0) {
        setGameState(prevState => ({
          ...prevState,
          round: prevState.round + 1,
        }));
      }
      return nextIndex;
    });

    setGameState(prev => ({
      ...prev,
      turn: prev.turn + 1,
      doublesCount: 0,
    }));

    setGameMode(GameModes.NORMAL);
  };

  const purchaseProperty = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || !currentPlayer || property.ownerId || !property.price) return;

    if (currentPlayer.cash >= property.price) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, ownerId: currentPlayer.id } : p
      ));

      setPlayers(prev => prev.map(p => 
        p.id === currentPlayer.id ? { ...p, cash: p.cash - property.price! } : p
      ));

      updateNetWorth(currentPlayer.id, -property.price);
    }
  };

  const mortgageProperty = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || property.ownerId !== currentPlayer?.id || property.mortgaged) return;

    const mortgageValue = property.mortgageValue || Math.floor((property.price || 0) / 2);

    setProperties(prev => prev.map(p => 
      p.id === propertyId ? { ...p, mortgaged: true } : p
    ));

    setPlayers(prev => prev.map(p => 
      p.id === currentPlayer.id ? { ...p, cash: p.cash + mortgageValue } : p
    ));

    updateNetWorth(currentPlayer.id, mortgageValue);
  };

  const unmortgageProperty = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || property.ownerId !== currentPlayer?.id || !property.mortgaged) return;

    const unmortgageCost = property.mortgageValue ? 
      Math.floor(property.mortgageValue * 1.1) : 
      Math.floor((property.price || 0) * 0.55);

    if (currentPlayer.cash >= unmortgageCost) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, mortgaged: false } : p
      ));

      setPlayers(prev => prev.map(p => 
        p.id === currentPlayer.id ? { ...p, cash: p.cash - unmortgageCost } : p
      ));

      updateNetWorth(currentPlayer.id, -unmortgageCost);
    }
  };

  const buildHouse = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || property.ownerId !== currentPlayer?.id || property.houses >= 4) return;

    const houseCost = property.houseCost || 50;
    
    if (currentPlayer.cash >= houseCost && gameState.housesRemaining > 0) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, houses: p.houses + 1 } : p
      ));

      setPlayers(prev => prev.map(p => 
        p.id === currentPlayer.id ? { ...p, cash: p.cash - houseCost } : p
      ));

      setGameState(prev => ({ ...prev, housesRemaining: prev.housesRemaining - 1 }));
      updateNetWorth(currentPlayer.id, -houseCost);
    }
  };

  const buildHotel = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || property.ownerId !== currentPlayer?.id || property.houses !== 4 || property.hotels > 0) return;

    const hotelCost = property.hotelCost || property.houseCost || 50;
    
    if (currentPlayer.cash >= hotelCost && gameState.hotelsRemaining > 0) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, houses: 0, hotels: 1 } : p
      ));

      setPlayers(prev => prev.map(p => 
        p.id === currentPlayer.id ? { ...p, cash: p.cash - hotelCost } : p
      ));

      setGameState(prev => ({ 
        ...prev, 
        hotelsRemaining: prev.hotelsRemaining - 1,
        housesRemaining: prev.housesRemaining + 4 // Return houses to bank
      }));
      
      updateNetWorth(currentPlayer.id, -hotelCost);
    }
  };

  const demolishBuilding = (propertyId: string, buildingType: 'house' | 'hotel') => {
    const property = properties.find(p => p.id === propertyId);
    if (!property || property.ownerId !== currentPlayer?.id) return;

    if (buildingType === 'hotel' && property.hotels > 0) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, hotels: 0, houses: 4 } : p
      ));
      setGameState(prev => ({ 
        ...prev, 
        hotelsRemaining: prev.hotelsRemaining + 1,
        housesRemaining: prev.housesRemaining - 4
      }));
    } else if (buildingType === 'house' && property.houses > 0) {
      setProperties(prev => prev.map(p => 
        p.id === propertyId ? { ...p, houses: p.houses - 1 } : p
      ));
      setGameState(prev => ({ ...prev, housesRemaining: prev.housesRemaining + 1 }));
    }
  };

  const updateNetWorth = (playerId: string, change: number) => {
    setPlayers(prev => prev.map(player => {
      if (player.id === playerId) {
        const newNetWorth = player.netWorth + change;
        return {
          ...player,
          netWorth: newNetWorth,
          lastNetWorthChange: change,
        };
      }
      return player;
    }));
  };

  const initiateTrade = (giverId: string, receiverId: string) => {
    const giver = players.find(p => p.id === giverId);
    const receiver = players.find(p => p.id === receiverId);
    
    if (giver && receiver) {
      setTradingPlayers({ giver, receiver });
    }
  };

  const closeTrade = () => {
    setTradingPlayers(null);
  };

  const executeTrade = (giverOffer: TradeOffer, receiverOffer: TradeOffer) => {
    // Transfer properties
    setProperties(prev => prev.map(property => {
      if (giverOffer.properties.includes(property.id)) {
        return { ...property, ownerId: receiverOffer.playerId };
      }
      if (receiverOffer.properties.includes(property.id)) {
        return { ...property, ownerId: giverOffer.playerId };
      }
      return property;
    }));

    // Transfer cash
    setPlayers(prev => prev.map(player => {
      if (player.id === giverOffer.playerId) {
        return { ...player, cash: player.cash - giverOffer.cash + receiverOffer.cash };
      }
      if (player.id === receiverOffer.playerId) {
        return { ...player, cash: player.cash - receiverOffer.cash + giverOffer.cash };
      }
      return player;
    }));

    closeTrade();
  };

  // Calculate net worth for all players
  useEffect(() => {
    setPlayers(prev => prev.map(player => {
      const ownedProperties = properties.filter(p => p.ownerId === player.id);
      const propertyValue = ownedProperties.reduce((total, property) => {
        let value = property.mortgaged ? 0 : (property.price || 0);
        value += (property.houses * (property.houseCost || 50));
        value += (property.hotels * (property.hotelCost || property.houseCost || 50));
        return total + value;
      }, 0);
      
      return {
        ...player,
        netWorth: player.cash + propertyValue,
      };
    }));
  }, [properties, players]);

  return {
    gameState,
    players,
    setPlayers,
    properties,
    currentPlayer,
    gameMode,
    selectedProperty,
    tradingPlayers,
    hasRolled,
    showPropertyAction,
    animatedPosition,
    initializeGame,
    rollDice,
    endTurn,
    purchaseProperty,
    mortgageProperty,
    unmortgageProperty,
    buildHouse,
    buildHotel,
    demolishBuilding,
    setGameMode,
    setSelectedProperty,
    setShowPropertyAction,
    initiateTrade,
    closeTrade,
    executeTrade,
  };
}