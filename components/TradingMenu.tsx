import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView, TextInput, Alert } from 'react-native';
import { X, ArrowRight, DollarSign } from 'lucide-react-native';
import type { Player, Property, TradeOffer } from '@/types/game';

interface TradingMenuProps {
  visible: boolean;
  players: { giver: Player; receiver: Player };
  properties: Property[];
  onClose: () => void;
  onTrade: (giverOffer: TradeOffer, receiverOffer: TradeOffer) => void;
}

export default function TradingMenu({
  visible,
  players,
  properties,
  onClose,
  onTrade
}: TradingMenuProps) {
  const [giverOffer, setGiverOffer] = useState<TradeOffer>({
    playerId: players.giver.id,
    properties: [],
    cash: 0
  });
  
  const [receiverOffer, setReceiverOffer] = useState<TradeOffer>({
    playerId: players.receiver.id,
    properties: [],
    cash: 0
  });

  const giverProperties = properties.filter(p => p.ownerId === players.giver.id);
  const receiverProperties = properties.filter(p => p.ownerId === players.receiver.id);

  const toggleProperty = (propertyId: string, isGiver: boolean) => {
    if (isGiver) {
      setGiverOffer(prev => ({
        ...prev,
        properties: prev.properties.includes(propertyId)
          ? prev.properties.filter(id => id !== propertyId)
          : [...prev.properties, propertyId]
      }));
    } else {
      setReceiverOffer(prev => ({
        ...prev,
        properties: prev.properties.includes(propertyId)
          ? prev.properties.filter(id => id !== propertyId)
          : [...prev.properties, propertyId]
      }));
    }
  };

  const updateCash = (amount: number, isGiver: boolean) => {
    if (isGiver) {
      setGiverOffer(prev => ({ ...prev, cash: Math.max(0, amount) }));
    } else {
      setReceiverOffer(prev => ({ ...prev, cash: Math.max(0, amount) }));
    }
  };

  const handleProposeTrade = () => {
    if (giverOffer.properties.length === 0 && giverOffer.cash === 0 &&
        receiverOffer.properties.length === 0 && receiverOffer.cash === 0) {
      Alert.alert('Invalid Trade', 'Both offers cannot be empty');
      return;
    }

    if (giverOffer.cash > players.giver.cash || receiverOffer.cash > players.receiver.cash) {
      Alert.alert('Insufficient Funds', 'One or both players don\'t have enough cash');
      return;
    }

    Alert.alert(
      'Confirm Trade',
      'Are both players agreeing to this trade?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Accept Trade', onPress: () => onTrade(giverOffer, receiverOffer) }
      ]
    );
  };

  const calculateOfferValue = (offer: TradeOffer, playerId: string): number => {
    const propertyValue = offer.properties.reduce((total, propId) => {
      const property = properties.find(p => p.id === propId);
      return total + (property?.price || 0);
    }, 0);
    
    return propertyValue + offer.cash;
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Trade Agreement</Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <X size={20} color="#f1f5f9" />
            </Pressable>
          </View>

          <View style={styles.playersHeader}>
            <Text style={styles.playerName}>{players.giver.name} Gives</Text>
            <ArrowRight size={20} color="#94a3b8" />
            <Text style={styles.playerName}>{players.receiver.name} Gives</Text>
          </View>

          <ScrollView style={styles.content}>
            <View style={styles.tradeSection}>
              <View style={styles.offerColumn}>
                <Text style={styles.offerTitle}>What {players.giver.name} Gives</Text>
                
                <View style={styles.cashSection}>
                  <View style={styles.cashHeader}>
                    <DollarSign size={16} color="#22c55e" />
                    <Text style={styles.cashLabel}>Cash</Text>
                  </View>
                  <TextInput
                    style={styles.cashInput}
                    value={giverOffer.cash.toString()}
                    onChangeText={(text) => updateCash(parseInt(text) || 0, true)}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor="#64748b"
                  />
                  <Text style={styles.availableCash}>
                    Available: ${players.giver.cash}
                  </Text>
                </View>

                <View style={styles.propertiesSection}>
                  <Text style={styles.propertiesLabel}>Properties</Text>
                  {giverProperties.map(property => (
                    <Pressable
                      key={property.id}
                      style={[
                        styles.propertyItem,
                        giverOffer.properties.includes(property.id) && styles.selectedProperty
                      ]}
                      onPress={() => toggleProperty(property.id, true)}
                    >
                      <View style={[styles.propertyColor, { backgroundColor: property.color || '#64748b' }]} />
                      <View style={styles.propertyInfo}>
                        <Text style={styles.propertyName}>{property.name}</Text>
                        <Text style={styles.propertyValue}>${property.price || 0}</Text>
                      </View>
                      {property.mortgaged && (
                        <Text style={styles.mortgagedLabel}>MORTGAGED</Text>
                      )}
                    </Pressable>
                  ))}
                  {giverProperties.length === 0 && (
                    <Text style={styles.noProperties}>No properties owned</Text>
                  )}
                </View>
              </View>

              <View style={styles.offerColumn}>
                <Text style={styles.offerTitle}>What {players.receiver.name} Gives</Text>
                
                <View style={styles.cashSection}>
                  <View style={styles.cashHeader}>
                    <DollarSign size={16} color="#22c55e" />
                    <Text style={styles.cashLabel}>Cash</Text>
                  </View>
                  <TextInput
                    style={styles.cashInput}
                    value={receiverOffer.cash.toString()}
                    onChangeText={(text) => updateCash(parseInt(text) || 0, false)}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor="#64748b"
                  />
                  <Text style={styles.availableCash}>
                    Available: ${players.receiver.cash}
                  </Text>
                </View>

                <View style={styles.propertiesSection}>
                  <Text style={styles.propertiesLabel}>Properties</Text>
                  {receiverProperties.map(property => (
                    <Pressable
                      key={property.id}
                      style={[
                        styles.propertyItem,
                        receiverOffer.properties.includes(property.id) && styles.selectedProperty
                      ]}
                      onPress={() => toggleProperty(property.id, false)}
                    >
                      <View style={[styles.propertyColor, { backgroundColor: property.color || '#64748b' }]} />
                      <View style={styles.propertyInfo}>
                        <Text style={styles.propertyName}>{property.name}</Text>
                        <Text style={styles.propertyValue}>${property.price || 0}</Text>
                      </View>
                      {property.mortgaged && (
                        <Text style={styles.mortgagedLabel}>MORTGAGED</Text>
                      )}
                    </Pressable>
                  ))}
                  {receiverProperties.length === 0 && (
                    <Text style={styles.noProperties}>No properties owned</Text>
                  )}
                </View>
              </View>
            </View>

            <View style={styles.tradeSummary}>
              <Text style={styles.summaryTitle}>Trade Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {players.giver.name} offers: ${calculateOfferValue(giverOffer, players.giver.id)}
                </Text>
                <Text style={styles.summaryLabel}>
                  {players.receiver.name} offers: ${calculateOfferValue(receiverOffer, players.receiver.id)}
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.tradeButton} onPress={handleProposeTrade}>
              <Text style={styles.tradeButtonText}>Propose Trade</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    width: '95%',
    maxWidth: 600,
    maxHeight: '90%',
    borderWidth: 2,
    borderColor: '#334155',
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
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
  },
  closeButton: {
    padding: 4,
  },
  playersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#334155',
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  content: {
    flex: 1,
  },
  tradeSection: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  offerColumn: {
    flex: 1,
  },
  offerTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 12,
    textAlign: 'center',
  },
  cashSection: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  cashHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  cashLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  cashInput: {
    backgroundColor: '#1e293b',
    borderRadius: 6,
    padding: 8,
    color: '#f1f5f9',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 4,
  },
  availableCash: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  propertiesSection: {
    flex: 1,
  },
  propertiesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 8,
  },
  propertyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: 6,
    padding: 8,
    marginBottom: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedProperty: {
    borderColor: '#3b82f6',
    backgroundColor: '#1e40af',
  },
  propertyColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 8,
  },
  propertyInfo: {
    flex: 1,
  },
  propertyName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  propertyValue: {
    fontSize: 11,
    color: '#94a3b8',
  },
  mortgagedLabel: {
    fontSize: 10,
    color: '#ef4444',
    fontWeight: '600',
  },
  noProperties: {
    fontSize: 12,
    color: '#94a3b8',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 16,
  },
  tradeSummary: {
    backgroundColor: '#334155',
    margin: 16,
    borderRadius: 8,
    padding: 12,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#94a3b8',
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#6b7280',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  tradeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#059669',
    alignItems: 'center',
  },
  tradeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
});