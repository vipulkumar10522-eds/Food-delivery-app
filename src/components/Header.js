import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Header({ title }) {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        {title}
      </Text>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    marginTop: 40,
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ff6600',
  },

});