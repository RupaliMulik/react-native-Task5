import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import GymBackground from '../components/GymBackground';
import SearchHeader from '../components/SearchHeader';
import GymCard from '../components/GymCard';
import { GYMS } from '../data/gyms';

const GymSearchScreen = () => {
  const [query, setQuery] = useState('');

  const filteredGyms = useMemo(() => {
    const q = query.toLowerCase();
    return GYMS.filter(
      item =>
        item.name.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <View style={styles.root}>
      <GymBackground />

      {/* <SafeAreaView style={styles.content}> */}
        <SearchHeader
          value={query}
          onChange={setQuery}
          onBack={() => {}}
        />
        <SafeAreaView style={styles.content} edges={['left', 'right', 'bottom']}>

        <Text style={styles.section}>Near by hotel gyms...</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredGyms.map(item => (
            <GymCard
              key={item.id}
              name={item.name}
              address={item.address}
            />
          ))}

          {filteredGyms.length === 0 && (
            <Text style={styles.empty}>No gyms found</Text>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default GymSearchScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
    // paddingTop: 50,
    // borderRadius:35
  },
  content: {
    flex: 1,
    // paddingHorizontal: 16,
  },
  section: {
    color: '#B5B5B5',
    fontSize: 14,
    marginBottom: 4,
    paddingHorizontal: 10,
  },
  empty: {
    color: '#888',
    textAlign: 'center',
    marginTop: 40,
  },
});
