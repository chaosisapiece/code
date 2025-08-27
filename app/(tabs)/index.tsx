import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GameBoard from '@/components/GameBoard';
import PlayerPanel from '@/components/PlayerPanel';
import GameControls from '@/components/GameControls';
import PropertyCard from '@/components/PropertyCard';
import TradingMenu from '@/components/TradingMenu';
import { useGameState } from '@/hooks/useGameState';
import { GameModes, type Player, type Property } from '@/types/game';

export default function GameScreen() {
  const {
    gameState,
    players,
    properties,
    currentPlayer,
    gameMode,
    selectedProperty,
    tradingPlayers,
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
    initiateTrade,
    closeTrade,
    executeTrade,
  } = useGameState();

  const [showPropertyCard, setShowPropertyCard] = useState(false);
  const [showTrading, setShowTrading] = useState(false);

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setShowPropertyCard(true);
  };

  const handlePlayerClick = (player: Player) => {
    if (player.id !== currentPlayer?.id) {
      initiateTrade(currentPlayer?.id || '', player.id);
      setShowTrading(true);
    }
  };

  const handlePropertyAction = (property: Property) => {
    switch (gameMode) {
      case GameModes.MORTGAGE:
        if (property.ownerId === currentPlayer?.id && !property.mortgaged) {
          mortgageProperty(property.id);
        }
        break;
      case GameModes.UNMORTGAGE:
        if (property.ownerId === currentPlayer?.id && property.mortgaged) {
          unmortgageProperty(property.id);
        }
        break;
      case GameModes.BUILD:
        if (property.ownerId === currentPlayer?.id && property.type === 'street') {
          if (property.houses < 4) {
            buildHouse(property.id);
          } else if (property.houses === 4 && property.hotels === 0) {
            buildHotel(property.id);
          }
        }
        break;
      case GameModes.DEMOLISH:
        if (property.ownerId === currentPlayer?.id) {
          if (property.hotels > 0) {
            demolishBuilding(property.id, 'hotel');
          } else if (property.houses > 0) {
            demolishBuilding(property.id, 'house');
          }
        }
        break;
      default:
        if (!property.ownerId && currentPlayer) {
          Alert.alert(
            'Purchase Property',
            `Do you want to buy ${property.name} for $${property.price}?`,
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Buy', onPress: () => purchaseProperty(property.id) }
            ]
          );
        }
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.gameContainer}>
        <View style={styles.boardContainer}>
          <GameBoard
            properties={properties}
            players={players}
            currentPlayer={currentPlayer}
            gameMode={gameMode}
            onPropertyClick={handlePropertyClick}
            onPropertyAction={handlePropertyAction}
          />
        </View>
        
        <View style={styles.sidePanel}>
          <GameControls
            currentPlayer={currentPlayer}
            gameState={gameState}
            gameMode={gameMode}
            onRollDice={rollDice}
            onEndTurn={endTurn}
            onModeChange={setGameMode}
          />
          
          <ScrollView style={styles.playersContainer}>
            {players.map((player) => (
              <PlayerPanel
                key={player.id}
                player={player}
                properties={properties.filter(p => p.ownerId === player.id)}
                isCurrentPlayer={player.id === currentPlayer?.id}
                onPlayerClick={() => handlePlayerClick(player)}
              />
            ))}
          </ScrollView>
        </View>
      </View>

      {showPropertyCard && selectedProperty && (
        <PropertyCard
          property={selectedProperty}
          visible={showPropertyCard}
          onClose={() => setShowPropertyCard(false)}
          onAction={() => handlePropertyAction(selectedProperty)}
          currentPlayer={currentPlayer}
          gameMode={gameMode}
        />
      )}

      {showTrading && tradingPlayers && (
        <TradingMenu
          visible={showTrading}
          players={tradingPlayers}
          properties={properties}
          onClose={() => setShowTrading(false)}
          onTrade={executeTrade}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  gameContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  boardContainer: {
    flex: 2,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sidePanel: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderLeftWidth: 2,
    borderLeftColor: '#334155',
  },
  playersContainer: {
    flex: 1,
    padding: 16,
  },
});