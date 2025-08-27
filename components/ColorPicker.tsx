import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { Palette } from 'lucide-react-native';

interface ColorPickerProps {
  color: string;
  onColorChange: (color: string) => void;
}

const PROPERTY_COLORS = [
  { name: 'Brown', value: '#8B4513' },
  { name: 'Light Blue', value: '#87CEEB' },
  { name: 'Pink', value: '#FF1493' },
  { name: 'Orange', value: '#FFA500' },
  { name: 'Red', value: '#FF0000' },
  { name: 'Yellow', value: '#FFFF00' },
  { name: 'Green', value: '#00FF00' },
  { name: 'Dark Blue', value: '#00008B' },
  { name: 'Purple', value: '#800080' },
  { name: 'Gray', value: '#808080' },
  { name: 'Black', value: '#000000' },
  { name: 'White', value: '#FFFFFF' },
];

export default function ColorPicker({ color, onColorChange }: ColorPickerProps) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <>
      <Pressable style={styles.colorButton} onPress={() => setShowPicker(true)}>
        <View style={[styles.colorPreview, { backgroundColor: color }]} />
        <Palette size={16} color="#94a3b8" />
      </Pressable>

      <Modal visible={showPicker} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.picker}>
            <Text style={styles.pickerTitle}>Select Color</Text>
            <View style={styles.colorGrid}>
              {PROPERTY_COLORS.map((colorOption) => (
                <Pressable
                  key={colorOption.value}
                  style={[
                    styles.colorOption,
                    { backgroundColor: colorOption.value },
                    color === colorOption.value && styles.selectedColor
                  ]}
                  onPress={() => {
                    onColorChange(colorOption.value);
                    setShowPicker(false);
                  }}
                />
              ))}
            </View>
            <Pressable style={styles.cancelButton} onPress={() => setShowPicker(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  colorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: 6,
    padding: 8,
    gap: 8,
  },
  colorPreview: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#64748b',
  },
  overlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    alignItems: 'center',
  },
  picker: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    minWidth: 250,
  },
  pickerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 12,
    textAlign: 'center',
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: '#ffffff',
  },
  cancelButton: {
    backgroundColor: '#6b7280',
    borderRadius: 6,
    padding: 8,
    alignItems: 'center',
  },
  cancelText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});