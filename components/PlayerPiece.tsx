import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Player } from '@/types/game';

interface PlayerPieceProps {
  player: Player;
  isCurrentPlayer: boolean;
}

export default function PlayerPiece({ player, isCurrentPlayer }: PlayerPieceProps) {
  return (
    <View style={[
      styles.piece,
      { backgroundColor: player.color },
      isCurrentPlayer && styles.currentPlayerPiece
    ]} />
  );
}

const styles = StyleSheet.create({
  piece: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ffffff80',
    position: 'absolute',
    bottom: 12,
    left: 4,
  },
  currentPlayerPiece: {
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
});