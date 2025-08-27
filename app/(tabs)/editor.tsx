import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Save, Upload, Download, Plus, Trash2 } from 'lucide-react-native';
import ColorPicker from '@/components/ColorPicker';
import { useBoardEditor } from '@/hooks/useBoardEditor';
import type { BoardConfiguration } from '@/types/game';

export default function BoardEditor() {
  const {
    currentBoard,
    savedBoards,
    updateProperty,
    updateCorner,
    saveBoard,
    loadBoard,
    createNewBoard,
    deleteBoard,
    exportBoard,
    importBoard,
  } = useBoardEditor();

  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [boardName, setBoardName] = useState(currentBoard.name);

  const handlePropertyUpdate = (propertyId: string, field: string, value: string) => {
    updateProperty(propertyId, field, value);
  };

  const handleSaveBoard = () => {
    saveBoard({ ...currentBoard, name: boardName });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Board Editor</Text>
        <View style={styles.headerControls}>
          <Pressable style={styles.iconButton} onPress={createNewBoard}>
            <Plus size={20} color="#63b3ed" />
          </Pressable>
          <Pressable style={styles.iconButton} onPress={handleSaveBoard}>
            <Save size={20} color="#48bb78" />
          </Pressable>
          <Pressable style={styles.iconButton} onPress={() => exportBoard(currentBoard)}>
            <Upload size={20} color="#ed8936" />
          </Pressable>
          <Pressable style={styles.iconButton} onPress={importBoard}>
            <Download size={20} color="#9f7aea" />
          </Pressable>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.boardInfo}>
          <Text style={styles.sectionTitle}>Board Settings</Text>
          <TextInput
            style={styles.input}
            value={boardName}
            onChangeText={setBoardName}
            placeholder="Board Name"
            placeholderTextColor="#64748b"
          />
        </View>

        <ScrollView style={styles.propertiesSection}>
          <Text style={styles.sectionTitle}>Properties</Text>
          {currentBoard.properties.map((property) => (
            <View key={property.id} style={styles.propertyEditor}>
              <Text style={styles.propertyName}>{property.name}</Text>
              
              <View style={styles.propertyFields}>
                <TextInput
                  style={styles.input}
                  value={property.name}
                  onChangeText={(value) => handlePropertyUpdate(property.id, 'name', value)}
                  placeholder="Property Name"
                  placeholderTextColor="#64748b"
                />
                
                {property.type === 'street' && (
                  <>
                    <TextInput
                      style={styles.input}
                      value={property.price?.toString() || ''}
                      onChangeText={(value) => handlePropertyUpdate(property.id, 'price', value)}
                      placeholder="Price"
                      keyboardType="numeric"
                      placeholderTextColor="#64748b"
                    />
                    
                    <ColorPicker
                      color={property.color || '#gray'}
                      onColorChange={(color) => handlePropertyUpdate(property.id, 'color', color)}
                    />
                  </>
                )}
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.savedBoards}>
          <Text style={styles.sectionTitle}>Saved Boards</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {savedBoards.map((board) => (
              <View key={board.id} style={styles.boardCard}>
                <Pressable onPress={() => loadBoard(board.id)}>
                  <Text style={styles.boardCardTitle}>{board.name}</Text>
                  <Text style={styles.boardCardSubtitle}>
                    {board.properties.length} properties
                  </Text>
                </Pressable>
                <Pressable 
                  style={styles.deleteButton}
                  onPress={() => deleteBoard(board.id)}
                >
                  <Trash2 size={16} color="#ef4444" />
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  headerControls: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#1e293b',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  boardInfo: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
    color: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#334155',
  },
  propertiesSection: {
    flex: 1,
    marginBottom: 24,
  },
  propertyEditor: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  propertyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 12,
  },
  propertyFields: {
    gap: 8,
  },
  savedBoards: {
    height: 120,
  },
  boardCard: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 12,
    marginRight: 8,
    minWidth: 120,
    position: 'relative',
  },
  boardCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  boardCardSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});