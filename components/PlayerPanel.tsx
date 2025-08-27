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
        styles.container,
        isCurrentPlayer && styles.currentPlayer,
        player.bankrupt && styles.bankruptPlayer
      ]}
      onPress={onPlayerClick}
    >
      <View style={styles.header}>
        <View style={styles.playerInfo}>
          <View style={[styles.colorIndicator, { backgroundColor: player.color }]} />
          <View>
            <Text style={styles.playerName}>{player.name}</Text>
            <Text style={styles.position}>Position: {player.position}</Text>
          </View>
        </View>
        
        {player.inJail && (
          <View style={styles.jailIndicator}>
            <Text style={styles.jailText}>JAIL</Text>
          </View>
        )}
      </View>

      <View style={styles.finances}>
        <View style={styles.cashRow}>
          <Text style={styles.cashLabel}>Cash:</Text>
          <Text style={styles.cashAmount}>${player.cash}</Text>
        </View>
        
        <View style={styles.netWorthRow}>
          <Text style={styles.netWorthLabel}>Net Worth:</Text>
          <View style={styles.netWorthContainer}>
            <Text style={styles.netWorth}>${player.netWorth}</Text>
            {getNetWorthChangeText() && (
              <Text style={[
                styles.netWorthChange,
                { color: getNetWorthChangeColor() }
              ]}>
                {getNetWorthChangeText()}
              </Text>
            )}
          </View>
        </View>
      </View>

      {properties.length > 0 && (
        <View style={styles.propertiesContainer}>
          <Text style={styles.propertiesTitle}>Properties ({properties.length})</Text>
          <View style={styles.propertiesGrid}>
            {properties.slice(0, 8).map((property) => (
              <View
                key={property.id}
                style={[
                  styles.propertyRect,
                  { backgroundColor: property.color || '#64748b' },
                  property.mortgaged && styles.mortgagedRect
                ]}
              />
            ))}
            {properties.length > 8 && (
              <View style={styles.moreProperties}>
                <Text style={styles.moreText}>+{properties.length - 8}</Text>
              </View>
            )}
          </View>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#334155',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ffffff40',
  },
  playerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  position: {
    fontSize: 12,
    color: '#94a3b8',
  },
  jailIndicator: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  jailText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
  },
  finances: {
    gap: 8,
    marginBottom: 12,
  },
  cashRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cashLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  cashAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#22c55e',
  },
  netWorthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  netWorthLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  netWorthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  netWorth: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  netWorthChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  propertiesContainer: {
    marginTop: 8,
  },
  propertiesTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 8,
  },
  propertiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  propertyRect: {
    width: 16,
    height: 12,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  mortgagedRect: {
    borderColor: '#ef4444',
    borderWidth: 2,
  },
  moreProperties: {
    width: 16,
    height: 12,
    borderRadius: 2,
    backgroundColor: '#64748b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreText: {
    fontSize: 8,
    color: '#ffffff',
    fontWeight: '600',
  },
});