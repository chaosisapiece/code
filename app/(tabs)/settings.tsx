import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CircleHelp as HelpCircle, Save } from 'lucide-react-native';
import { useGameSettings } from '@/hooks/useGameSettings';

export default function GameSettings() {
  const { settings, updateSetting, saveSettings, resetToDefaults } = useGameSettings();
  
  const [showHelp, setShowHelp] = useState<string | null>(null);

  const renderSetting = (
    key: string,
    label: string,
    value: any,
    type: 'number' | 'boolean' | 'select',
    helpText?: string,
    options?: Array<{label: string, value: any}>
  ) => (
    <View key={key} style={styles.settingRow}>
      <View style={styles.settingHeader}>
        <Text style={styles.settingLabel}>{label}</Text>
        {helpText && (
          <Pressable onPress={() => setShowHelp(showHelp === key ? null : key)}>
            <HelpCircle size={20} color="#64748b" />
          </Pressable>
        )}
      </View>
      
      {showHelp === key && helpText && (
        <Text style={styles.helpText}>{helpText}</Text>
      )}
      
      {type === 'boolean' && (
        <Switch
          value={value}
          onValueChange={(newValue) => updateSetting(key, newValue)}
          trackColor={{ false: '#334155', true: '#3b82f6' }}
          thumbColor="#f1f5f9"
        />
      )}
      
      {type === 'number' && (
        <TextInput
          style={styles.numberInput}
          value={value.toString()}
          onChangeText={(text) => updateSetting(key, parseInt(text) || 0)}
          keyboardType="numeric"
          placeholderTextColor="#64748b"
        />
      )}
      
      {type === 'select' && options && (
        <View style={styles.selectContainer}>
          {options.map((option) => (
            <Pressable
              key={option.value}
              style={[
                styles.selectOption,
                value === option.value && styles.selectOptionActive
              ]}
              onPress={() => updateSetting(key, option.value)}
            >
              <Text style={[
                styles.selectOptionText,
                value === option.value && styles.selectOptionTextActive
              ]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Game Settings</Text>
        <View style={styles.headerButtons}>
          <Pressable style={styles.button} onPress={saveSettings}>
            <Save size={20} color="#48bb78" />
            <Text style={styles.buttonText}>Save</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.resetButton]} onPress={resetToDefaults}>
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial Settings</Text>
          
          {renderSetting(
            'goSalary',
            'GO Salary',
            settings.goSalary,
            'number',
            'Amount received when passing GO'
          )}
          
          {renderSetting(
            'goBonus',
            'GO Landing Bonus',
            settings.goBonus,
            'number',
            'Additional amount received when landing directly on GO'
          )}
          
          {renderSetting(
            'initialCash',
            'Initial Cash',
            settings.initialCash,
            'number',
            'Starting money for each player'
          )}
          
          {renderSetting(
            'jailRentCollection',
            'Jail Rent Collection (%)',
            settings.jailRentCollection,
            'number',
            'Percentage of rent collected while in jail'
          )}
          
          {renderSetting(
            'jailFee',
            'Jail Fee',
            settings.jailFee,
            'number',
            'Amount to pay to get out of jail'
          )}
          
          {renderSetting(
            'freeParkingBonus',
            'Free Parking Bonus',
            settings.freeParkingBonus,
            'number',
            'Amount gained or lost when landing on Free Parking'
          )}
          
          {renderSetting(
            'mortgageInterest',
            'Mortgage Interest (%)',
            settings.mortgageInterest,
            'number',
            'Bank fee percentage for reclaiming mortgaged properties'
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Game Rules</Text>
          
          {renderSetting(
            'roundLimit',
            'Round Limit',
            settings.roundLimit,
            'number',
            'Game ends after this many passes of GO (0 = unlimited)'
          )}
          
          {renderSetting(
            'manualDice',
            'Manual Dice Entry',
            settings.manualDice,
            'boolean',
            'Allow manual entry of dice rolls for testing'
          )}
          
          {renderSetting(
            'initialProperties',
            'Initial Properties',
            settings.initialProperties,
            'number',
            'Number of random properties to give each player at start'
          )}
          
          {renderSetting(
            'propertyAcquisition',
            'Property Acquisition',
            settings.propertyAcquisition,
            'select',
            'How unowned properties are handled',
            [
              { label: 'Buy or Auction', value: 'auction' },
              { label: 'Buy or Pass', value: 'pass' }
            ]
          )}
          
          {renderSetting(
            'hotelPlacement',
            'Early Hotel Placement',
            settings.hotelPlacement,
            'boolean',
            'Allow hotels after 3 houses instead of 4'
          )}
          
          {renderSetting(
            'quickBankruptcy',
            'Quick Bankruptcy',
            settings.quickBankruptcy,
            'boolean',
            'Game ends when first player goes bankrupt'
          )}
          
          {renderSetting(
            'speedDie',
            'Speed Die Mode',
            settings.speedDie,
            'boolean',
            'Add third die with Mr. Monopoly, Bus, and numbers 1-3'
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resource Limits</Text>
          
          {renderSetting(
            'hotelsAvailable',
            'Hotels Available',
            settings.hotelsAvailable,
            'number',
            'Total number of hotels in the game'
          )}
          
          {renderSetting(
            'housesAvailable',
            'Houses Available',
            settings.housesAvailable,
            'number',
            'Total number of houses in the game'
          )}
        </View>
      </ScrollView>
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
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#1e293b',
    gap: 8,
  },
  resetButton: {
    backgroundColor: '#dc2626',
  },
  buttonText: {
    color: '#f1f5f9',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 16,
  },
  settingRow: {
    backgroundColor: '#1e293b',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
  },
  settingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#f1f5f9',
  },
  helpText: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  numberInput: {
    backgroundColor: '#334155',
    borderRadius: 6,
    padding: 8,
    color: '#f1f5f9',
    textAlign: 'right',
    minWidth: 80,
  },
  selectContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  selectOption: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#334155',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectOptionActive: {
    borderColor: '#3b82f6',
  },
  selectOptionText: {
    color: '#94a3b8',
    fontSize: 14,
  },
  selectOptionTextActive: {
    color: '#f1f5f9',
    fontWeight: '600',
  },
});