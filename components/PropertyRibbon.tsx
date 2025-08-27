import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Player } from '@/types/game';

interface PropertyRibbonProps {
  ownerId: string;
  players: Player[];
}

export default function PropertyRibbon({ ownerId, players }: PropertyRibbonProps) {
  const owner = players.find(p => p.id === ownerId);
  if (!owner) return null;

  const getRibbonStyle = () => {
    const baseStyle = [styles.ribbon, { backgroundColor: owner.color }];
    
    switch (owner.ribbonShape) {
      case 'square':
        return [...baseStyle, styles.square];
      case 'slash':
        return [...baseStyle, styles.slash];
      case 'bookmark':
        return [...baseStyle, styles.bookmark];
      case 'diamond':
        return [...baseStyle, styles.diamond];
      case 'hexagon':
        return [...baseStyle, styles.hexagon];
      default:
        return [...baseStyle, styles.rounded];
    }
  };

  const renderRibbonContent = () => {
    switch (owner.ribbonShape) {
      case 'slash':
        return <View style={styles.slashLine} />;
      case 'bookmark':
        return (
          <>
            <View style={styles.bookmarkTriangle} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <View style={getRibbonStyle()}>
      {renderRibbonContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  ribbon: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 12,
    height: 8,
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  rounded: {
    borderRadius: 6,
  },
  square: {
    borderRadius: 0,
  },
  slash: {
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmark: {
    borderRadius: 2,
    position: 'relative',
  },
  diamond: {
    borderRadius: 0,
    transform: [{ rotate: '45deg' }],
  },
  hexagon: {
    borderRadius: 0,
    // Note: True hexagon would need custom drawing, this is simplified
  },
  slashLine: {
    width: 10,
    height: 1,
    backgroundColor: '#ffffff80',
    transform: [{ rotate: '45deg' }],
  },
  bookmarkTriangle: {
    position: 'absolute',
    bottom: -4,
    right: 2,
    width: 0,
    height: 0,
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderTopWidth: 4,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#ffffff40',
  },
});