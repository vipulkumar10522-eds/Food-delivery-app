import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity
} from 'react-native';

import Animated, {
  BounceIn,
} from 'react-native-reanimated';

const cartItems = [
  {
    id: '1',
    name: 'Burger',
    price: 149,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd'
  },
  {
    id: '2',
    name: 'Pizza',
    price: 299,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591'
  },
];

export default function CartScreen({ navigation })  {

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const renderItem = ({ item }) => (
    <Animated.View
      entering={BounceIn.duration(700)}
      style={styles.card}
    >

      {/* Food Image */}
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      {/* Food Details */}
      <View style={styles.details}>

        <Text style={styles.foodName}>{item.name}</Text>

        <Text style={styles.foodPrice}>
          ₹{item.price}
        </Text>

        <Text style={styles.quantity}>
          Quantity: {item.quantity}
        </Text>

      </View>

    </Animated.View>
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>My Cart</Text>

      {/* Cart Items */}
      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />

      {/* Total */}
      <View style={styles.totalContainer}>

        <Text style={styles.totalText}>
          Total: ₹{totalPrice}
        </Text>

        {/* Checkout Button */}
        <TouchableOpacity
  style={styles.checkoutButton}
  onPress={() => navigation.navigate('checkout')}
>
          <Text style={styles.checkoutText}>
            Proceed To Checkout
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff6600',
    marginTop: 40,
    marginBottom: 20,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    padding: 10,
    elevation: 3,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },

  details: {
    marginLeft: 15,
    justifyContent: 'center',
  },

  foodName: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  foodPrice: {
    fontSize: 18,
    color: '#666',
    marginVertical: 5,
  },

  quantity: {
    fontSize: 16,
  },

  totalContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: '#ddd',
    paddingTop: 20,
  },

  totalText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  checkoutButton: {
    backgroundColor: '#ff6600',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  checkoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});