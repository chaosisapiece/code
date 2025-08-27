import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert } from 'react-native';
import { Dice1, Dice6, Menu, TrendingUp, Chrome as Home, Hammer, Wrench } from 'lucide-react-native';
import { GameModes, type Player, type GameState } from '@/types/game';

interface GameControlsProps {
  currentPlayer?: Player;
  gameState: GameState;
  gameMode: GameModes;
  onRollDice: () => void;
  onEndTurn: () => void;
  onModeChange: (mode: GameModes) => void;
}

export default function GameControls({
  currentPlayer,
  gameState,
  gameMode,
  onRollDice,
  onEndTurn,
  onModeChange
}: GameControlsProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [manualDice, setManualDice] = useState('');

  const handleManualRoll = () => {
    const roll = parseInt(manualDice);
    if (roll >= 2 && roll <= 12) {
      onRollDice();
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
      <View style={styles.header}>
        <Text style={styles.title}>Game Controls</Text>
        <Pressable
          style={styles.menuButton}
          onPress={() => setShowMenu(!showMenu)}
        >
          <Menu size={20} color="#f1f5f9" />
        </Pressable>
      </View>

      <View style={styles.turnInfo}>
        <Text style={styles.turnLabel}>Current Player</Text>
        <Text style={styles.currentPlayerName}>
          {currentPlayer?.name || 'None'}
        </Text>
        <Text style={styles.turnNumber}>
          Turn {gameState.turn} • Round {gameState.round}
        </Text>
      </View>

      <View style={styles.diceSection}>
        <Text style={styles.sectionTitle}>Dice Roll</Text>
        {gameState.lastRoll && (
          <View style={styles.lastRoll}>
            <Text style={styles.lastRollText}>
              Last Roll: {gameState.lastRoll.join(' + ')} = {gameState.lastRoll.reduce((a, b) => a + b, 0)}
            </Text>
            {gameState.doublesCount > 0 && (
              <Text style={styles.doublesText}>
                Doubles: {gameState.doublesCount}
              </Text>
            )}
          </View>
        )}
        
        <View style={styles.diceControls}>
          <Pressable style={styles.rollButton} onPress={onRollDice}>
            <Dice6 size={20} color="#ffffff" />
            <Text style={styles.rollButtonText}>Roll Dice</Text>
          </Pressable>
          
          <TextInput
            style={styles.manualInput}
            value={manualDice}
            onChangeText={setManualDice}
            placeholder="2-12"
            keyboardType="numeric"
            placeholderTextColor="#64748b"
          />
          <Pressable style={styles.manualButton} onPress={handleManualRoll}>
            <Text style={styles.manualButtonText}>Manual</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.modesSection}>
        <Text style={styles.sectionTitle}>Action Modes</Text>
        <View style={styles.modesGrid}>
          <Pressable
            style={getModeButtonStyle(GameModes.NORMAL)}
            onPress={() => onModeChange(GameModes.NORMAL)}
          >
            <Home size={16} color={gameMode === GameModes.NORMAL ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.NORMAL)}>Normal</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.MORTGAGE)}
            onPress={() => onModeChange(GameModes.MORTGAGE)}
          >
            <TrendingUp size={16} color={gameMode === GameModes.MORTGAGE ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.MORTGAGE)}>Mortgage</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.UNMORTGAGE)}
            onPress={() => onModeChange(GameModes.UNMORTGAGE)}
          >
            <TrendingUp size={16} color={gameMode === GameModes.UNMORTGAGE ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.UNMORTGAGE)}>Unmortgage</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.BUILD)}
            onPress={() => onModeChange(GameModes.BUILD)}
          >
            <Hammer size={16} color={gameMode === GameModes.BUILD ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.BUILD)}>Build</Text>
          </Pressable>
          
          <Pressable
            style={getModeButtonStyle(GameModes.DEMOLISH)}
            onPress={() => onModeChange(GameModes.DEMOLISH)}
          >
            <Wrench size={16} color={gameMode === GameModes.DEMOLISH ? '#ffffff' : '#94a3b8'} />
            <Text style={getModeButtonTextStyle(GameModes.DEMOLISH)}>Demolish</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.turnActions}>
        <Pressable style={styles.endTurnButton} onPress={onEndTurn}>
          <Text style={styles.endTurnText}>End Turn</Text>
        </Pressable>
      </View>

      <View style={styles.resources}>
        <Text style={styles.sectionTitle}>Resources</Text>
        <View style={styles.resourcesRow}>
          <View style={styles.resourceItem}>
            <Text style={styles.resourceLabel}>Houses</Text>
            <Text style={styles.resourceCount}>{gameState.housesRemaining}/30</Text>
          </View>
          <View style={styles.resourceItem}>
            <Text style={styles.resourceLabel}>Hotels</Text>
            <Text style={styles.resourceCount}>{gameState.hotelsRemaining}/12</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#334155',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  menuButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#475569',
  },
  turnInfo: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  turnLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 4,
  },
  currentPlayerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: 4,
  },
  turnNumber: {
    fontSize: 12,
    color: '#94a3b8',
  },
  diceSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 8,
  },
  lastRoll: {
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
  },
  lastRollText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  doublesText: {
    fontSize: 12,
    color: '#fbbf24',
    marginTop: 4,
  },
  diceControls: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  rollButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 8,
    padding: 12,
    gap: 8,
  },
  rollButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  manualInput: {
    width: 60,
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
    color: '#f1f5f9',
    textAlign: 'center',
    fontSize: 12,
  },
  manualButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 6,
    padding: 8,
  },
  manualButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  modesSection: {
    marginBottom: 16,
  },
  modesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
    gap: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeModeButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#60a5fa',
  },
  modeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94a3b8',
  },
  activeModeButtonText: {
    color: '#ffffff',
  },
  turnActions: {
    marginBottom: 16,
  },
  endTurnButton: {
    backgroundColor: '#dc2626',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  endTurnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  resources: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
  },
  resourcesRow: {
    flexDirection: 'row',
    gap: 16,
  },
  resourceItem: {
    flex: 1,
  },
  resourceLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  resourceCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
});