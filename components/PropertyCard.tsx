import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView, Animated } from 'react-native';
import { X, Chrome as Home, DollarSign, TrendingUp } from 'lucide-react-native';
import { GameModes, type Property, type Player } from '@/types/game';

interface PropertyCardProps {
  property: Property;
  visible: boolean;
  onClose: () => void;
  onAction: () => void;
  currentPlayer?: Player;
  gameMode: GameModes;
  hideCloseButton?: boolean;
}

export default function PropertyCard({
  property,
  visible,
  onClose,
  onAction,
  currentPlayer,
  gameMode,
  hideCloseButton = false
}: PropertyCardProps) {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const getActionButtonText = (): string => {
    if (!property.ownerId) {
      return `Buy for $${property.price}`;
    }
    
    if (property.ownerId !== currentPlayer?.id) {
      const rent = getCurrentRent();
      return `Pay Rent $${rent}`;
    }
    
    if (property.ownerId === currentPlayer?.id) {
      return 'Done';
    }
    
    switch (gameMode) {
      case GameModes.MORTGAGE:
        return property.mortgaged ? 'Already Mortgaged' : 'Mortgage Property';
      case GameModes.UNMORTGAGE:
        return property.mortgaged ? 'Unmortgage Property' : 'Not Mortgaged';
      case GameModes.BUILD:
        if (property.type !== 'street') return 'Cannot Build Here';
        if (property.houses < 4) return 'Build House';
        if (property.houses === 4 && property.hotels === 0) return 'Build Hotel';
        return 'Fully Developed';
      case GameModes.DEMOLISH:
        if (property.hotels > 0) return 'Demolish Hotel';
        if (property.houses > 0) return 'Demolish House';
        return 'Nothing to Demolish';
      default:
        return 'View Property';
    }
  };

  const canPerformAction = (): boolean => {
    if (!currentPlayer) return true;
    
    if (!property.ownerId) return currentPlayer.cash >= (property.price || 0);
    if (property.ownerId !== currentPlayer.id) return true; // Can pay rent
    if (property.ownerId === currentPlayer.id) return true; // Own property
    
    switch (gameMode) {
      case GameModes.MORTGAGE:
        return !property.mortgaged;
      case GameModes.UNMORTGAGE:
        return property.mortgaged;
      case GameModes.BUILD:
        return property.type === 'street' && 
               (property.houses < 4 || (property.houses === 4 && property.hotels === 0));
      case GameModes.DEMOLISH:
        return property.houses > 0 || property.hotels > 0;
      default:
        return false;
    }
  };

  const getCurrentRent = (): number => {
    if (!property.rent || property.mortgaged) return 0;
    
    if (property.type === 'street') {
      if (property.hotels > 0) {
        return property.rent[5] || property.rent[property.rent.length - 1];
      }
      if (property.houses > 0) {
        return property.rent[property.houses] || property.rent[0];
      }
    }
    
    return property.rent[0] || 0;
  };

  return (
    <Modal visible={visible} transparent animationType="none">
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.card, { 
          transform: [{ 
            scale: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1]
            })
          }]
        }]}>
          <View style={styles.header}>
            <View style={styles.titleSection}>
              {property.type === 'street' && property.color && (
                <View style={[styles.colorBar, { backgroundColor: property.color }]} />
              )}
              <Text style={styles.propertyName}>{property.name}</Text>
              <Text style={styles.propertyType}>{property.type.toUpperCase()}</Text>
            </View>
            {!hideCloseButton && (
              <Pressable style={styles.closeButton} onPress={onClose}>
                <X size={20} color="#f1f5f9" />
              </Pressable>
            )}
          </View>

          <ScrollView style={styles.content}>
            {property.price && (
              <View style={styles.priceSection}>
                <View style={styles.priceRow}>
                  <DollarSign size={16} color="#22c55e" />
                  <Text style={styles.priceLabel}>Purchase Price</Text>
                  <Text style={styles.priceValue}>${property.price}</Text>
                </View>
                
                {property.mortgageValue && (
                  <View style={styles.priceRow}>
                    <TrendingUp size={16} color="#f59e0b" />
                    <Text style={styles.priceLabel}>Mortgage Value</Text>
                    <Text style={styles.priceValue}>${property.mortgageValue}</Text>
                  </View>
                )}
              </View>
            )}

            {property.type === 'street' && property.rent && (
              <View style={styles.rentSection}>
                <Text style={styles.sectionTitle}>Rent Information</Text>
                <View style={styles.rentGrid}>
                  <View style={[styles.rentRow, getCurrentRent() === (property.rent[0] || 0) && styles.currentRent]}>
                    <Text style={styles.rentLabel}>Base Rent</Text>
                    <Text style={styles.rentValue}>${property.rent[0] || 0}</Text>
                  </View>
                  
                  {property.rent.slice(1, 5).map((rent, index) => (
                    <View key={index} style={[
                      styles.rentRow,
                      getCurrentRent() === rent && styles.currentRent
                    ]}>
                      <Text style={styles.rentLabel}>{index + 1} House{index > 0 ? 's' : ''}</Text>
                      <Text style={styles.rentValue}>${rent}</Text>
                    </View>
                  ))}
                  
                  {property.rent[5] && (
                    <View style={[
                      styles.rentRow,
                      getCurrentRent() === property.rent[5] && styles.currentRent
                    ]}>
                      <Text style={styles.rentLabel}>Hotel</Text>
                      <Text style={styles.rentValue}>${property.rent[5]}</Text>
                    </View>
                  )}
                </View>
              </View>
            )}

            {property.houseCost && (
              <View style={styles.buildingSection}>
                <Text style={styles.sectionTitle}>Building Costs</Text>
                <View style={styles.buildingGrid}>
                  <View style={styles.buildingRow}>
                    <Home size={16} color="#22c55e" />
                    <Text style={styles.buildingLabel}>House</Text>
                    <Text style={styles.buildingValue}>${property.houseCost}</Text>
                  </View>
                  {property.hotelCost && (
                    <View style={styles.buildingRow}>
                      <Home size={16} color="#ef4444" />
                      <Text style={styles.buildingLabel}>Hotel</Text>
                      <Text style={styles.buildingValue}>${property.hotelCost}</Text>
                    </View>
                  )}
                </View>
              </View>
            )}

            <View style={styles.statusSection}>
              <Text style={styles.sectionTitle}>Current Status</Text>
              <View style={styles.statusGrid}>
                {property.ownerId && (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>Owner</Text>
                    <Text style={styles.statusValue}>
                      {property.ownerId === currentPlayer?.id ? 'You' : 'Other Player'}
                    </Text>
                  </View>
                )}
                
                {property.houses > 0 && (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>Houses</Text>
                    <Text style={styles.statusValue}>{property.houses}</Text>
                  </View>
                )}
                
                {property.hotels > 0 && (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>Hotels</Text>
                    <Text style={styles.statusValue}>{property.hotels}</Text>
                  </View>
                )}
                
                {property.mortgaged && (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>Status</Text>
                    <Text style={[styles.statusValue, styles.mortgagedText]}>Mortgaged</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.statisticsSection}>
              <Text style={styles.sectionTitle}>Statistics</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{property.timesLandedOn}</Text>
                  <Text style={styles.statLabel}>Times Landed On</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>${property.totalEarned}</Text>
                  <Text style={styles.statLabel}>Total Earned</Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              style={[
                styles.actionButton,
                canPerformAction() ? styles.enabledButton : styles.disabledButton
              ]}
              onPress={canPerformAction() ? onAction : undefined}
            >
              <Text style={[
                styles.actionButtonText,
                !canPerformAction() && styles.disabledButtonText
              ]}>
                {getActionButtonText()}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </Animated.View>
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
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
    borderWidth: 2,
    borderColor: '#334155',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  titleSection: {
    flex: 1,
  },
  colorBar: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  propertyName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: 4,
  },
  propertyType: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  priceSection: {
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  priceLabel: {
    flex: 1,
    fontSize: 14,
    color: '#94a3b8',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  rentSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 8,
  },
  rentGrid: {
    gap: 4,
  },
  rentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
  },
  currentRent: {
    backgroundColor: '#3b82f6',
  },
  rentLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  rentValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  buildingSection: {
    marginBottom: 16,
  },
  buildingGrid: {
    gap: 8,
  },
  buildingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
  },
  buildingLabel: {
    flex: 1,
    fontSize: 14,
    color: '#94a3b8',
  },
  buildingValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  statusSection: {
    marginBottom: 16,
  },
  statusGrid: {
    gap: 4,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
  },
  statusLabel: {
    fontSize: 14,
    color: '#94a3b8',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  mortgagedText: {
    color: '#ef4444',
  },
  statisticsSection: {
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#334155',
    borderRadius: 6,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
  },
  actions: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  actionButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  enabledButton: {
    backgroundColor: '#3b82f6',
  },
  disabledButton: {
    backgroundColor: '#374151',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  disabledButtonText: {
    color: '#9ca3af',
  },
});