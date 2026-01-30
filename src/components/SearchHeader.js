import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const SearchHeader = ({ value, onChange, onBack }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <MaterialIcons name="arrow-back" size={22} color="#fff" />
      </TouchableOpacity>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search by locality or hotel name"
          placeholderTextColor="#616161d3"
          value={value}
          onChangeText={onChange}
          style={styles.input}
        />
        <MaterialIcons name="search" size={20} color="#fff" />
      </View>
    </View>
  );
};

export default SearchHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
     backgroundColor:'#0e0d0d',
    // borderRadius:30,
    paddingTop:50,
    paddingBottom:10,
    paddingLeft:10,
    paddingRight:10,
    borderRadius:15,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(24, 23, 23, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(36, 33, 33, 0.9)',
    borderRadius: 22,
    paddingHorizontal: 14,
    height: 44,
  },
  input: {
    flex: 1,
    color: '#fff',
    marginRight: 8,
  },
});
