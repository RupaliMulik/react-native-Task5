import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const GymCard = ({ name, address }) => {
  return (
    <View style={styles.card}>
      <View style={styles.textWrap}>
        <Text style={styles.title} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.address} numberOfLines={2} ellipsizeMode="tail" >
          {address}
        </Text>
      </View>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );
};

export default GymCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
     marginHorizontal: 14,
    
  },
  textWrap: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  address: {
    color: '#9A9A9A',
    fontSize: 13,
    flex: 1,
    marginTop: 4,
    flexWrap: 'wrap',
  },
  btn: {
    borderWidth: 1,
    borderColor: '#7CFF5B',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  btnText: {
    color: '#7CFF5B',
    fontSize: 13,
    fontWeight: '600',
  },
});
