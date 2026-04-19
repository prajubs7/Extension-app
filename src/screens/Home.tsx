import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {useSelector} from 'react-redux';
import { RootState } from '../store/store';
import { Card } from '../store/slice/card.slice';
import Header from '../components/Header';
import CardItem from '../components/Cards';
import TabFilter from '../components/Tab';
import Heading from '../components/Heading';


export default function Home() {
  const {cards, filter} = useSelector((state: RootState) => state.cards);

  const filteredCards = cards.filter((card: Card) => {
    if (filter === 'active') return card.removeStatus === true;
    if (filter === 'inactive') return card.removeStatus === false;
    return true; // 'All'
  });

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Sticky Header */}
      <Header />

      <FlatList
        data={filteredCards}
        keyExtractor={item => String(item.id)}
        renderItem={({item}) => <CardItem item={item} />}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.subHeader}>
            <Heading />
            <TabFilter />
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});
