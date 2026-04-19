import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import { useAppDispatch } from '../hooks/useHook';
import { setFilter } from '../store/slice/card.slice';


type FilterType = 'All' | 'active' | 'inactive';

const TABS: {label: string; value: FilterType}[] = [
  {label: 'All', value: 'All'},
  {label: 'Active', value: 'active'},
  {label: 'Inactive', value: 'inactive'},
];

export const TabFilter = () => {
  const [selected, setSelected] = useState<FilterType>('All');
  const dispatch = useAppDispatch();

  const handlePress = (value: FilterType) => {
    setSelected(value);
    dispatch(setFilter(value));
  };

  return (
    <View style={styles.container}>
      {TABS.map(tab => (
        <TouchableOpacity
          key={tab.value}
          style={[styles.tab, selected === tab.value && styles.activeTab]}
          onPress={() => handlePress(tab.value)}
          activeOpacity={0.8}>
          <Text
            style={[
              styles.tabText,
              selected === tab.value && styles.activeTabText,
            ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default TabFilter;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 6,
  },
  tab: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: '#e0e0e0',
  },
  activeTab: {
    backgroundColor: '#e53935',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333333',
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
