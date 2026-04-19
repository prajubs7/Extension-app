import React from 'react';
import {
  View, Text, Image, TouchableOpacity,
  Switch, StyleSheet, StatusBar, ScrollView, Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { removeCard, toggleRemoveStatus } from '../store/slice/card.slice';
import { useAppDispatch } from '../hooks/useHook';
import { RootStackParamList } from '../../App';
import { Share } from 'react-native';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;
type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function Detail() {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation<NavProp>();
  const dispatch = useAppDispatch();

  const { id } = route.params; // get id passed from Home

  // Find the card from Redux store by id
  const card = useSelector((state: RootState) =>
    state.cards.cards.find(c => c.id === id)
  );

  // If card was removed, go back
  if (!card) {
    navigation.goBack();
    return null;
  }

    const handleShare = async () => {
        try {
            await Share.share({
            title: card.title,
            message: `Check out ${card.title} — ${card.description}\n\nhttps://extension-pbsweb.netlify.app/share?ref=${card.id}`,
            url: `https://extension-pbsweb.netlify.app/share?ref=${card.id}`,
            });
        } catch (error) {
            console.error('Share error:', error);
        }
    };

  const handleRemove = () => {
    Alert.alert(
      'Remove Extension',
      `Remove "${card.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            dispatch(removeCard(card.id));
            navigation.goBack(); // go back after removing
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header with back button */}
     <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Extension Detail</Text>

 
        <TouchableOpacity onPress={handleShare} style={styles.shareHeaderBtn}>
            <Text style={styles.shareHeaderText}>Share</Text>
        </TouchableOpacity>
    </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Card Image */}
        <View style={styles.imageContainer}>
         <Image source={card.image as any} style={styles.image} resizeMode="contain" />
        </View>

        {/* Title & Status */}
        <View style={styles.titleRow}>
          <Text style={styles.title}>{card.title}</Text>
          <View style={[styles.badge, card.removeStatus ? styles.badgeActive : styles.badgeInactive]}>
            <Text style={styles.badgeText}>
              {card.removeStatus ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.description}>{card.description}</Text>

        {/* Toggle */}
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>
            {card.removeStatus ? 'Enabled' : 'Disabled'}
          </Text>
          <Switch
            value={card.removeStatus}
            onValueChange={() => dispatch(toggleRemoveStatus(card.id))}
            trackColor={{ false: '#cccccc', true: '#ef9a9a' }}
            thumbColor={card.removeStatus ? '#e53935' : '#f5f5f5'}
        />
        </View>

        {/* Remove Button */}
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={handleRemove}
          activeOpacity={0.8}>
          <Text style={styles.removeBtnText}>Remove Extension</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#ffffff',
  },
  backBtn: {
    padding: 4,
  },
  backArrow: {
    fontSize: 22,
    color: '#e53935',
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  shareHeaderBtn: {
  backgroundColor: '#1a73e8',
  borderRadius: 16,
  paddingHorizontal: 14,
  paddingVertical: 6,
},
shareHeaderText: {
  color: '#ffffff',
  fontWeight: '600',
  fontSize: 13,
},
  placeholder: {
    width: 30, // balances the header
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  imageContainer: {
    width: 110,
    height: 110,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeActive: {
    backgroundColor: '#fde8e8',
  },
  badgeInactive: {
    backgroundColor: '#eeeeee',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e53935',
  },
  description: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 32,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  removeBtn: {
    backgroundColor: '#e53935',
    borderRadius: 24,
    paddingHorizontal: 36,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
  },
  removeBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});