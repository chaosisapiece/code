import React from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PropertyRibbon from './PropertyRibbon';
import PlayerPiece from './PlayerPiece';
import { GameModes, type Player, type Property } from '@/types/game';

interface GameBoardProps {
  properties: Property[];
  players: Player[];
  currentPlayer?: Player;
  gameMode: GameModes;
  onPropertyClick: (property: Property) => void;
  onPropertyAction: (property: Property) => void;
  animatedPosition?: Animated.Value;
}

export default function GameBoard({ 
  properties, 
  players, 
  currentPlayer, 
  gameMode,
  onPropertyClick, 
  onPropertyAction,
  animatedPosition
}: GameBoardProps) {
  // Correct Monopoly board layout - clockwise from GO (bottom-right)
  const boardLayout = {
    bottom: [0, 39, 37, 36, 34, 32, 31, 29, 28, 26, 20], // GO to FREE PARKING (right to left)
    left: [21, 23, 24, 25, 27, 28, 30], // After FREE PARKING (bottom to top)
    top: [30, 32, 33, 34, 36, 37, 38, 39, 1, 3, 10], // GO TO JAIL to JAIL (left to right)
    right: [11, 13, 14, 16, 18, 19] // After JAIL (top to bottom)
  };

  const getPropertyStyle = (property: Property, position: number) => {
    const isHighlighted = getPropertyHighlight(property);
    
    let baseStyle;
    if (boardLayout.bottom.includes(position)) baseStyle = styles.bottomProperty;
    else if (boardLayout.right.includes(position)) baseStyle = styles.rightProperty;
    else if (boardLayout.top.includes(position)) baseStyle = styles.topProperty;
    else baseStyle = styles.leftProperty;
    
    return [
      baseStyle,
      property.mortgaged && styles.mortgagedProperty,
      isHighlighted && styles.highlightedProperty
    ];
  };

  const getPropertyHighlight = (property: Property): boolean => {
    if (!currentPlayer || gameMode === GameModes.NORMAL) return false;
    
    switch (gameMode) {
      case GameModes.MORTGAGE:
        return property.ownerId === currentPlayer.id && !property.mortgaged;
      case GameModes.UNMORTGAGE:
        return property.ownerId === currentPlayer.id && property.mortgaged;
      case GameModes.BUILD:
        return property.ownerId === currentPlayer.id && 
               property.type === 'street' && 
               (property.houses < 4 || (property.houses === 4 && property.hotels === 0));
      case GameModes.DEMOLISH:
        return property.ownerId === currentPlayer.id && 
               (property.houses > 0 || property.hotels > 0);
      default:
        return false;
    }
  };

  const getRentDisplay = (property: Property): string => {
    if (!property.price) return '';
    
    if (property.ownerId) {
      const currentRent = calculateCurrentRent(property);
      return `$${currentRent}`;
    }
    
    switch (gameMode) {
      case GameModes.BUILD:
        return property.houseCost ? `$${property.houseCost}` : `$${property.price}`;
      case GameModes.MORTGAGE:
        return property.mortgageValue ? `$${property.mortgageValue}` : `$${Math.floor(property.price / 2)}`;
      case GameModes.UNMORTGAGE:
        const unmortgageCost = property.mortgageValue ? 
          Math.floor(property.mortgageValue * 1.1) : 
          Math.floor(property.price * 0.55);
        return `$${unmortgageCost}`;
      default:
        return `$${property.price}`;
    }
  };

  const calculateCurrentRent = (property: Property): number => {
    if (!property.rent || property.mortgaged) return 0;
    
    if (property.type === 'street') {
      if (property.hotels > 0) {
        return property.rent[5] || property.rent[property.rent.length - 1];
      }
      if (property.houses > 0) {
        return property.rent[property.houses] || property.rent[0];
      }
      // Check for monopoly
      const colorGroup = properties.filter(p => p.color === property.color && p.type === 'street');
      const ownedInGroup = colorGroup.filter(p => p.ownerId === property.ownerId);
      if (ownedInGroup.length === colorGroup.length) {
        return property.rent[0] * 2;
      }
    }
    
    return property.rent[0];
  };

  const renderProperty = (property: Property) => {
    const playersOnProperty = players.filter(p => p.position === property.position);
    const priceText = getRentDisplay(property);
    const isOwned = !!property.ownerId;
    
    return (
      <Pressable
        key={property.id}
        style={getPropertyStyle(property, property.position)}
        onPress={() => onPropertyClick(property)}
        onLongPress={() => onPropertyAction(property)}
      >
        {property.type === 'street' && property.color && (
          <View style={[styles.colorBar, { backgroundColor: property.color }]} />
        )}
        
        <View style={styles.propertyContent}>
          <Text style={styles.propertyName} numberOfLines={2}>
            {property.name}
          </Text>
          
          <Text style={[
            styles.propertyPrice,
            isOwned && styles.rentPrice
          ]}>
            {priceText}
          </Text>
          
          {property.houses > 0 && (
            <View style={styles.housesContainer}>
              {Array.from({ length: property.houses }).map((_, i) => (
                <View key={i} style={styles.house} />
              ))}
            </View>
          )}
          
          {property.hotels > 0 && (
            <View style={styles.hotelsContainer}>
              <View style={styles.hotel} />
            </View>
          )}
        </View>

        {property.ownerId && (
          <PropertyRibbon 
            ownerId={property.ownerId}
            players={players}
          />
        )}
        
        {playersOnProperty.map(player => (
          <PlayerPiece 
            key={player.id}
            player={player}
            isCurrentPlayer={currentPlayer?.id === player.id}
            position="property"
            index={playersOnProperty.indexOf(player)}
          />
        ))}
      </Pressable>
    );
  };

  const renderCorner = (position: number, name: string) => (
    <View key={position} style={styles.corner}>
      <LinearGradient
        colors={['#1a365d', '#2d3748']}
        style={styles.cornerGradient}
      >
        <Text style={styles.cornerText}>{name}</Text>
        {players.filter(p => p.position === position).map(player => (
          <PlayerPiece 
            key={player.id}
            player={player}
            isCurrentPlayer={currentPlayer?.id === player.id}
            position="corner"
            index={players.filter(p => p.position === position).indexOf(player)}
          />
        ))}
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.board}>
      <View style={styles.center}>
        <Text style={styles.centerTitle}>MONOPOLY</Text>
        <Text style={styles.centerSubtitle}>Classic Edition</Text>
      </View>
      
      {/* Bottom row */}
      <View style={styles.bottomRow}>
        {[0, 39, 37, 36, 34, 32, 31, 29, 28, 26, 20].map(pos => 
          pos === 0 ? renderCorner(0, 'GO') :
          pos === 20 ? renderCorner(20, 'FREE PARKING') :
          renderProperty(properties.find(p => p.position === pos)!)
        )}
      </View>
      
      {/* Left column */}
      <View style={styles.leftColumn}>
        {[21, 23, 24, 25, 27, 28].map(pos => renderProperty(properties.find(p => p.position === pos)!))}
      </View>
      
      {/* Top row */}
      <View style={styles.topRow}>
        {[30, 32, 33, 35, 37, 38, 2, 3, 5, 8, 10].map(pos => 
          pos === 30 ? renderCorner(30, 'GO TO JAIL') :
          pos === 10 ? renderCorner(10, 'JAIL') :
          renderProperty(properties.find(p => p.position === pos)!)
        )}
      </View>
      
      {/* Right column */}
      <View style={styles.rightColumn}>
        {[11, 13, 14, 16, 18, 19].map(pos => renderProperty(properties.find(p => p.position === pos)!))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: 600,
    height: 600,
    backgroundColor: '#2d3748',
    borderRadius: 16,
    borderWidth: 4,
    borderColor: '#1a365d',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  center: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -75 }, { translateY: -30 }],
    width: 150,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f1f5f9',
    textAlign: 'center',
  },
  centerSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  bottomRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    height: 80,
  },
  topRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row-reverse',
    height: 80,
  },
  leftColumn: {
    position: 'absolute',
    left: 0,
    top: 80,
    bottom: 80,
    width: 80,
    flexDirection: 'column-reverse',
  },
  rightColumn: {
    position: 'absolute',
    right: 0,
    top: 80,
    bottom: 80,
    width: 80,
    flexDirection: 'column',
  },
  corner: {
    width: 80,
    height: 80,
  },
  cornerGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  cornerText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#f1f5f9',
    textAlign: 'center',
  },
  bottomProperty: {
    flex: 1,
    height: 80,
    backgroundColor: '#1e293b',
    borderLeftWidth: 1,
    borderLeftColor: '#334155',
    position: 'relative',
  },
  topProperty: {
    flex: 1,
    height: 80,
    backgroundColor: '#1e293b',
    borderRightWidth: 1,
    borderRightColor: '#334155',
    position: 'relative',
  },
  leftProperty: {
    flex: 1,
    width: 80,
    backgroundColor: '#1e293b',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    position: 'relative',
  },
  rightProperty: {
    flex: 1,
    width: 80,
    backgroundColor: '#1e293b',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    position: 'relative',
  },
  mortgagedProperty: {
    backgroundColor: '#7f1d1d',
  },
  highlightedProperty: {
    backgroundColor: '#1e40af',
    borderColor: '#3b82f6',
    borderWidth: 2,
  },
  colorBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
  },
  propertyContent: {
    flex: 1,
    padding: 4,
    paddingTop: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  propertyName: {
    fontSize: 8,
    fontWeight: '600',
    color: '#f1f5f9',
    textAlign: 'center',
    lineHeight: 10,
  },
  propertyPrice: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
  },
  rentPrice: {
    color: '#ef4444',
  },
  housesContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 16,
    gap: 1,
  },
  house: {
    width: 6,
    height: 6,
    backgroundColor: '#22c55e',
    borderRadius: 1,
  },
  hotelsContainer: {
    position: 'absolute',
    bottom: 16,
  },
  hotel: {
    width: 12,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 2,
  },
});