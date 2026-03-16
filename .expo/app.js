import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.row}>
        <View style={[styles.square, styles.first]} />
        <View style={[styles.square, styles.second]} />
        <View style={[styles.square, styles.third]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around', 
    alignItems: 'center',
  },
  square: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  first: {
    backgroundColor: '#ff7f50',
  },
  second: {
    backgroundColor: '#6a5acd',
  },
  third: {
    backgroundColor: '#20b2aa',
  },
});