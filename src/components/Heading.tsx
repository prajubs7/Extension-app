import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export const Heading =() => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Extension List</Text>
    </View>
  );
}

export default Heading;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 4,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
  },
});
