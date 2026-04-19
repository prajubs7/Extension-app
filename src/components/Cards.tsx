import React from 'react';
import {
  View, Text, Image, TouchableOpacity,
  Switch, StyleSheet, Alert, Share,  // ✅ add Share
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Card, removeCard, toggleRemoveStatus } from '../store/slice/card.slice';
import { useAppDispatch } from '../hooks/useHook';
import { RootStackParamList } from '../../App';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
type CardProps = { item: Card };

const CardItem: React.FC<CardProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavProp>();

  const handleRemove = () => {
    Alert.alert('Remove Extension', `Remove "${item.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => dispatch(removeCard(item.id)),
      },
    ]);
  };

  
  const handleShare = async () => {
    try {
      await Share.share({
        title: item.title,
        message: `Check out ${item.title} — ${item.description}\n\nhttps://extension-pbsweb.netlify.app/share?ref=${item.id}`,
        url: `https://extension-pbsweb.netlify.app/share?ref=${item.id}`,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detail', { id: item.id })}
      activeOpacity={0.85}>

      {/* Top row: image + text */}
      <View style={styles.topRow}>
        <Image source={item.image as any} style={styles.image} resizeMode="contain" />
        <View style={styles.textBlock}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.description} numberOfLines={3}>{item.description}</Text>
        </View>
      </View>

      {/* Bottom row: remove + share + toggle */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.removeBtn} onPress={handleRemove} activeOpacity={0.8}>
          <Text style={styles.removeBtnText}>Remove</Text>
        </TouchableOpacity>

        {/* ✅ Share button */}
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare} activeOpacity={0.8}>
          <Text style={styles.shareBtnText}>Share</Text>
        </TouchableOpacity>

        <Switch
          value={item.removeStatus}
          onValueChange={() => dispatch(toggleRemoveStatus(item.id))}
          trackColor={{ false: '#cccccc', true: '#ef9a9a' }}
          thumbColor={item.removeStatus ? '#e53935' : '#f5f5f5'}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CardItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  image: {
    width: 52,
    height: 52,
    marginRight: 12,
    borderRadius: 8,
  },
  textBlock: { flex: 1 },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 17,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    paddingTop: 10,
  },
  removeBtn: {
    backgroundColor: '#e53935',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  removeBtnText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  // ✅ new
  shareBtn: {
    backgroundColor: '#1a73e8',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  shareBtnText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
});