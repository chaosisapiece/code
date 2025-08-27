import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert, Switch } from 'react-native';
import { Dice1, Dice6, Menu, TrendingUp, Chrome as Home, Hammer, Wrench } from 'lucide-react-native';
import { GameModes, type Player, type GameState } from '@/types/game';

interface GameControlsProps {
  currentPlayer?: Player;
  gameState: GameState;
  gameMode: GameModes;
  manualDiceEnabled?: boolean;
  hasRolled?: boolean;
  onRollDice: () => void;
  onEndTurn: () => void;
  onModeChange: (mode: GameModes) => void;
  onManualRoll?: (value: number) => void;
}

export default function GameControls({
  currentPlayer,
  gameState,
  gameMode,
  manualDiceEnabled = false,
  hasRolled = false,
  onRollDice,
  onEndTurn,
  onModeChange
  onManualRoll
}: GameControlsProps) {
  const [manualDice, setManualDice] = useState('');

  const handleManualRoll = () => {
    const roll = parseInt(manualDice);
    if (roll >= 2 && roll <= 12) {
      onManualRoll?.(roll);
      setManualDice('');
    } else {
      Alert.alert('Invalid Roll', 'Please enter a number between 2 and 12');
    }
  };

  const getModeButtonStyle = (mode: GameModes) => [
    styles.modeButton,
    gameMode === mode && styles.activeModeButton
  ];

  const getModeButtonTextStyle = (mode: GameModes) => [
    styles.modeButtonText,
    gameMode === mode && styles.activeModeButtonText
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controls</Text>

      <View style={styles.turnInfo}>
        <View style={styles.playerRow}>
          <View style={[styles.playerIndicator, { backgroundColor: currentPlayer?.color || '#64748b' }]} />
          <Text style={styles.currentPlayerName}>{currentPlayer?.name || 'None'}</Text>
        </View>
        <Text style={styles.turnNumber}>T{gameState.turn} • R{gameState.round}</Text>
      </View>

      <View style={styles.diceSection}>
        {gameState.lastRoll && (
          <View style={styles.lastRoll}>
            <Text style={styles.lastRollText}>
              {gameState.lastRoll.join(' + ')} = {gameState.lastRoll.reduce((a, b) => a + b, 0)}
            </Text>
            {gameState.doublesCount > 0 && (
              <Text style={styles.doublesText}>
                Doubles x{gameState.doublesCount}
              </Text>
            )}
          </View>
        )}
        
        <View style={styles.diceControls}>
          {!manualDiceEnabled ? (
            <Pressable 
              style={[styles.rollButton, hasRolled && styles.disabledButton]} 
              onPress={hasRolled ? undefined : onRollDice}
              disabled={hasRolled}
            >
              <Dice6 size={18} color="#ffffff" />
              <Text style={styles.rollButtonText}>
                {hasRolled ? 'Rolled' : 'Roll'}
              </Text>
            </Pressable>
          ) : (
            <View style={styles.manualDiceContainer}>
              <TextInput
                style={styles.manualInput}
                value={manualDice}
                onChangeText={setManualDice}
                placeholder="2-12"
                keyboardType="numeric"
                placeholderTextColor="#64748b"
              />
              <Pressable style={styles.manualButton} onPress={handleManualRoll}>
                <Text style={styles.manualButtonText}>Roll</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>

      <View style={styles.modesSection}>
        <Text style={styles.sectionTitle}>Actions</Text>
        <View style={styles.modesGrid}>
          <Pressable
            style={getModeButtonStyle(GameModes.NORMAL)}
            onPress={() => onModeChange(GameModes.NORMAL)}
          >
            <Home size={14} color={gameMode === GameModes.NORMAL ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.NORMAL)}>View</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.MORTGAGE)}
            onPress={() => onModeChange(GameModes.MORTGAGE)}
          >
            <TrendingUp size={14} color={gameMode === GameModes.MORTGAGE ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.MORTGAGE)}>Mort.</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.UNMORTGAGE)}
            onPress={() => onModeChange(GameModes.UNMORTGAGE)}
          >
            <TrendingUp size={14} color={gameMode === GameModes.UNMORTGAGE ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.UNMORTGAGE)}>Unmort.</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.BUILD)}
            onPress={() => onModeChange(GameModes.BUILD)}
          >
            <Hammer size={14} color={gameMode === GameModes.BUILD ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.BUILD)}>Build</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.DEMOLISH)}
            onPress={() => onModeChange(GameModes.DEMOLISH)}
          >
            <Wrench size={14} color={gameMode === GameModes.DEMOLISH ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.DEMOLISH)}>Demo.</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.resources}>
        <View style={styles.resourcesRow}>
          <View style={styles.resourceItem}>
            <Text style={styles.resourceCount}>{gameState.housesRemaining}</Text>
            <Text style={styles.resourceLabel}>Houses</Text>
          </View>
          <View style={styles.resourceItem}>
            <Text style={styles.resourceCount}>{gameState.hotelsRemaining}</Text>
            <Text style={styles.resourceLabel}>Hotels</Text>
          </View>
        </View>
      </View>

      <Pressable style={styles.endTurnButton} onPress={onEndTurn}>
        <Text style={styles.endTurnText}>End Turn</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#334155',
    gap: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
    textAlign: 'center',
  },
  turnInfo: {
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  playerIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ffffff40',
  },
  currentPlayerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  turnNumber: {
    fontSize: 11,
    color: '#94a3b8',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 6,
  },
  lastRoll: {
    backgroundColor: '#1e293b',
    borderRadius: 4,
    padding: 6,
    marginBottom: 6,
  },
  lastRollText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  doublesText: {
    fontSize: 10,
    color: '#fbbf24',
    marginTop: 4,
  },
  diceControls: {
    // No changes needed
  },
  rollButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 6,
    padding: 10,
    gap: 6,
  },
  rollButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  manualDiceContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  manualInput: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderRadius: 4,
    padding: 6,
    color: '#f1f5f9',
    textAlign: 'center',
    fontSize: 11,
  },
  manualButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 4,
    padding: 6,
    paddingHorizontal: 12,
  },
  manualButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ffffff',
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  disabledButton: {
    backgroundColor: '#6b7280',
    opacity: 0.6,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 4,
    padding: 6,
    gap: 4,
    borderWidth: 2,
    borderColor: 'transparent',
    flex: 1,
    minWidth: '48%',
  },
  activeModeButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#60a5fa',
  },
  modeButtonText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94a3b8',
  },
  activeModeButtonText: {
    color: '#ffffff',
  },
  resources: {
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
  },
  resourcesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  resourceItem: {
    alignItems: 'center',
  },
  resourceLabel: {
    fontSize: 10,
    color: '#94a3b8',
  },
  resourceCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  endTurnButton: {
    backgroundColor: '#dc2626',
    borderRadius: 6,
    padding: 10,
    alignItems: 'center',
  },
  endTurnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
});