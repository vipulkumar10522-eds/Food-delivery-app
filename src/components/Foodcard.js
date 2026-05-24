import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function FoodCard({
  item,
  onPress
}) {

  return (

    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >

      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          {item.price}
        </Text>

      </View>

    </TouchableOpacity>

  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 180,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  price: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },

});