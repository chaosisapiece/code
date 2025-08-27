import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { Player, Property } from '@/types/game';

interface PlayerPanelProps {
  player: Player;
  properties: Property[];
  isCurrentPlayer: boolean;
  onPlayerClick: () => void;
}

export default function PlayerPanel({ 
  player, 
  properties, 
  isCurrentPlayer, 
  onPlayerClick 
}: PlayerPanelProps) {
  const getNetWorthChangeColor = () => {
    if (player.lastNetWorthChange > 0) return '#22c55e';
    if (player.lastNetWorthChange < 0) return '#ef4444';
    return '#94a3b8';
  };

  const getNetWorthChangeText = () => {
    if (player.lastNetWorthChange === 0) return '';
    const sign = player.lastNetWorthChange > 0 ? '+' : '';
    return `${sign}$${player.lastNetWorthChange}`;
  };

  return (
    <Pressable
      style={[
        styles.compactContainer,
        isCurrentPlayer && styles.currentPlayer,
        player.bankrupt && styles.bankruptPlayer
      ]}
      onPress={onPlayerClick}
    >
      <View style={styles.compactHeader}>
        <View style={styles.compactPlayerInfo}>
          <View style={[styles.colorIndicator, { backgroundColor: player.color }]} />
          <View>
            <Text style={styles.compactPlayerName}>{player.name}</Text>
            <Text style={styles.compactPosition}>Pos: {player.position}</Text>
          </View>
        </View>
        
        {player.inJail && (
          <View style={styles.compactJailIndicator}>
            <Text style={styles.compactJailText}>J</Text>
          </View>
        )}
      </View>

      <View style={styles.compactFinances}>
        <View style={styles.compactCashRow}>
          <Text style={styles.compactCashLabel}>$</Text>
          <Text style={styles.compactCashAmount}>{player.cash}</Text>
        </View>
        
        <View style={styles.compactNetWorthRow}>
          <Text style={styles.compactNetWorthLabel}>NW:</Text>
          <View style={styles.compactNetWorthContainer}>
            <Text style={styles.compactNetWorth}>${player.netWorth}</Text>
            {getNetWorthChangeText() && (
              <Text style={[
                styles.compactNetWorthChange,
                { color: getNetWorthChangeColor() }
              ]}>
                {getNetWorthChangeText()}
              </Text>
            )}
          </View>
        </View>
      </View>

      {properties.length > 0 && (
        <View style={styles.compactPropertiesContainer}>
          <Text style={styles.compactPropertiesTitle}>Props ({properties.length})</Text>
          <View style={styles.compactPropertiesGrid}>
            {properties.slice(0, 8).map((property) => (
              <View
                key={property.id}
                style={[
                  styles.compactPropertyRect,
                  { backgroundColor: property.color || '#64748b' },
                  property.mortgaged && styles.compactMortgagedRect
                ]}
              />
            ))}
            {properties.length > 8 && (
              <View style={styles.compactMoreProperties}>
                <Text style={styles.compactMoreText}>+{properties.length - 8}</Text>
              </View>
            )}
          </View>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  compactContainer: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  currentPlayer: {
    borderColor: '#3b82f6',
    backgroundColor: '#1e3a8a',
  },
  bankruptPlayer: {
    opacity: 0.6,
    backgroundColor: '#7f1d1d',
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  compactPlayerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  colorIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ffffff40',
  },
  compactPlayerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  compactPosition: {
    fontSize: 12,
    color: '#94a3b8',
  },
  compactJailIndicator: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  compactJailText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#ffffff',
  },
  compactFinances: {
    gap: 4,
    marginBottom: 6,
  },
  compactCashRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compactCashLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  compactCashAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#22c55e',
  },
  compactNetWorthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compactNetWorthLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  compactNetWorthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compactNetWorth: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  compactNetWorthChange: {
    fontSize: 10,
    fontWeight: '600',
  },
  compactPropertiesContainer: {
    marginTop: 4,
  },
  compactPropertiesTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 4,
  },
  compactPropertiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  compactPropertyRect: {
    width: 12,
    height: 8,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  compactMortgagedRect: {
    borderColor: '#ef4444',
    borderWidth: 2,
  },
  compactMoreProperties: {
    width: 12,
    height: 8,
    borderRadius: 2,
    backgroundColor: '#64748b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactMoreText: {
    fontSize: 6,
    color: '#ffffff',
    fontWeight: '600',
  },
});