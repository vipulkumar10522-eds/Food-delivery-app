import React from 'react';

import {
  TextInput,
  StyleSheet
} from 'react-native';

export default function SearchBar() {

  return (

    <TextInput
      placeholder="Search food..."
      style={styles.searchBar}
    />

  );
}

const styles = StyleSheet.create({

  searchBar: {
    backgroundColor: '#f5f5f5',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
  },

});