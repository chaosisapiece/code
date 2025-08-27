import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, TextInput, ScrollView } from 'react-native';
import { Play, Users, Settings, Info, Plus, Minus } from 'lucide-react-native';
import { PLAYER_COLORS, RIBBON_SHAPES } from '@/data/defaultPlayers';
import type { Player } from '@/types/game';

interface MainMenuProps {
  visible: boolean;
  onStartGame: (players: Player[]) => void;
  onSettings: () => void;
}

export default function MainMenu({ visible, onStartGame, onSettings }: MainMenuProps) {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: 'player-1',
      name: 'Player 1',
      color: PLAYER_COLORS[0],
      ribbonShape: RIBBON_SHAPES[0],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
    {
      id: 'player-2',
      name: 'Player 2',
      color: PLAYER_COLORS[1],
      ribbonShape: RIBBON_SHAPES[1],
      cash: 1500,
      position: 0,
      inJail: false,
      jailTurns: 0,
      bankrupt: false,
      netWorth: 1500,
      lastNetWorthChange: 0,
    },
  ]);

  const addPlayer = () => {
    if (players.length < 8) {
      const newPlayer: Player = {
        id: `player-${players.length + 1}`,
        name: `Player ${players.length + 1}`,
        color: PLAYER_COLORS[players.length % PLAYER_COLORS.length],
        ribbonShape: RIBBON_SHAPES[players.length % RIBBON_SHAPES.length],
        cash: 1500,
        position: 0,
        inJail: false,
        jailTurns: 0,
        bankrupt: false,
        netWorth: 1500,
        lastNetWorthChange: 0,
      };
      setPlayers([...players, newPlayer]);
    }
  };

  const removePlayer = () => {
    if (players.length > 2) {
      setPlayers(players.slice(0, -1));
    }
  };

  const updatePlayerName = (index: number, name: string) => {
    const updatedPlayers = [...players];
    updatedPlayers[index].name = name;
    setPlayers(updatedPlayers);
  };

  const updatePlayerColor = (index: number, colorIndex: number) => {
    const updatedPlayers = [...players];
    updatedPlayers[index].color = PLAYER_COLORS[colorIndex];
    setPlayers(updatedPlayers);
  };

  return (
    <Modal visible={visible} animationType="fade">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>MONOPOLY</Text>
          <Text style={styles.subtitle}>Classic Edition</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.playersSection}>
            <View style={styles.playersSectionHeader}>
              <Text style={styles.sectionTitle}>Players ({players.length})</Text>
              <View style={styles.playerControls}>
                <Pressable 
                  style={[styles.playerControlButton, players.length <= 2 && styles.disabledButton]}
                  onPress={removePlayer}
                  disabled={players.length <= 2}
                >
                  <Minus size={16} color={players.length <= 2 ? '#6b7280' : '#ef4444'} />
                </Pressable>
                <Pressable 
                  style={[styles.playerControlButton, players.length >= 8 && styles.disabledButton]}
                  onPress={addPlayer}
                  disabled={players.length >= 8}
                >
                  <Plus size={16} color={players.length >= 8 ? '#6b7280' : '#22c55e'} />
                </Pressable>
              </View>
            </View>

            <ScrollView style={styles.playersList}>
              {players.map((player, index) => (
                <View key={player.id} style={styles.playerItem}>
                  <View style={styles.playerInfo}>
                    <View style={[styles.playerColorIndicator, { backgroundColor: player.color }]} />
                    <TextInput
                      style={styles.playerNameInput}
                      value={player.name}
                      onChangeText={(text) => updatePlayerName(index, text)}
                      placeholder={`Player ${index + 1}`}
                      placeholderTextColor="#64748b"
                    />
                  </View>
                  
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.colorPicker}>
                    {PLAYER_COLORS.map((color, colorIndex) => (
                      <Pressable
                        key={colorIndex}
                        style={[
                          styles.colorOption,
                          { backgroundColor: color },
                          player.color === color && styles.selectedColor
                        ]}
                        onPress={() => updatePlayerColor(index, colorIndex)}
                      />
                    ))}
                  </ScrollView>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.gameRules}>
            <Text style={styles.rulesTitle}>Quick Rules</Text>
            <Text style={styles.rulesText}>
              • Roll dice to move around the board{'\n'}
              • Buy properties you land on{'\n'}
              • Collect rent from other players{'\n'}
              • Build houses and hotels{'\n'}
              • First to bankrupt others wins!
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.settingsButton} onPress={onSettings}>
            <Settings size={20} color="#94a3b8" />
            <Text style={styles.settingsButtonText}>Settings</Text>
          </Pressable>
          
          <Pressable style={styles.startButton} onPress={() => onStartGame(players)}>
            <Play size={20} color="#ffffff" />
            <Text style={styles.startButtonText}>Start Game</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#f1f5f9',
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 8,
  },
  content: {
    flex: 1,
    gap: 32,
  },
  playersSection: {
    flex: 1,
  },
  playersSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  playerControls: {
    flexDirection: 'row',
    gap: 8,
  },
  playerControlButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  playersList: {
    flex: 1,
  },
  playerItem: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playerColorIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ffffff40',
  },
  playerNameInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 12,
  },
  colorPicker: {
    flexDirection: 'row',
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: '#ffffff',
    borderWidth: 3,
  },
  gameRules: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
  },
  rulesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: 12,
  },
  rulesText: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
  },
  settingsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#374151',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  settingsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94a3b8',
  },
  startButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
});