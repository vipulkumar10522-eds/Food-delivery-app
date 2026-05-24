import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native';

export default function ProductScreen() {

  return (
    <ScrollView style={styles.container}>

      {/* Food Image */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd'
        }}
        style={styles.foodImage}
      />

      {/* Content */}
      <View style={styles.contentContainer}>

        {/* Food Name */}
        <Text style={styles.foodName}>Cheese Burger</Text>

        {/* Price */}
        <Text style={styles.foodPrice}>₹149</Text>

        {/* Description */}
        <Text style={styles.description}>
          Delicious cheesy burger with fresh vegetables,
          crispy patty, and soft bun.
        </Text>

        {/* Rating */}
        <Text style={styles.rating}>⭐ 4.5 Rating</Text>

        {/* Add To Cart Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Add To Cart</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  foodImage: {
    width: '100%',
    height: 300,
  },

  contentContainer: {
    padding: 20,
  },

  foodName: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  foodPrice: {
    fontSize: 24,
    color: '#ff6600',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
  },

  rating: {
    fontSize: 18,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#ff6600',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});