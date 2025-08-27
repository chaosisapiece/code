import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import type { GameSettings } from '@/types/game';

const DEFAULT_SETTINGS: GameSettings = {
  goSalary: 200,
  goBonus: 200,
  initialCash: 1500,
  jailRentCollection: 100,
  jailFee: 50,
  freeParkingBonus: -25,
  mortgageInterest: 10,
  roundLimit: 0,
  manualDice: false,
  initialProperties: 0,
  propertyAcquisition: 'auction',
  hotelPlacement: false,
  quickBankruptcy: false,
  speedDie: false,
  hotelsAvailable: 12,
  housesAvailable: 30,
};

export function useGameSettings() {
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      // In a real app, load from AsyncStorage
      // const savedSettings = await AsyncStorage.getItem('gameSettings');
      // if (savedSettings) {
      //   setSettings(JSON.parse(savedSettings));
      // }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const updateSetting = (key: keyof GameSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveSettings = async () => {
    try {
      // In a real app, save to AsyncStorage
      // await AsyncStorage.setItem('gameSettings', JSON.stringify(settings));
      Alert.alert('Success', 'Settings saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save settings');
    }
  };

  const resetToDefaults = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default values?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => setSettings(DEFAULT_SETTINGS)
        }
      ]
    );
  };

  return {
    settings,
    updateSetting,
    saveSettings,
    resetToDefaults,
  };
}