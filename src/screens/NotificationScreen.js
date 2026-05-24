import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList
} from 'react-native';

import Animated, {
  SlideInRight,
} from 'react-native-reanimated';

const notifications = [
  {
    id: '1',
    title: 'Order Placed',
    message: 'Your burger order has been placed successfully.',
    time: '2 mins ago',
  },
  {
    id: '2',
    title: 'Order Accepted',
    message: 'Restaurant has started preparing your order.',
    time: '10 mins ago',
  },
  {
    id: '3',
    title: 'Out For Delivery',
    message: 'Delivery partner is on the way.',
    time: '20 mins ago',
  },
  {
    id: '4',
    title: 'Order Delivered',
    message: 'Enjoy your meal 🍔',
    time: '1 hour ago',
  },
];

export default function NotificationScreen() {

  const renderItem = ({ item }) => (
    <Animated.View
      entering={SlideInRight.duration(600)}
      style={styles.card}
    >

      {/* Notification Icon */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🔔</Text>
      </View>

      {/* Notification Content */}
      <View style={styles.content}>

        <Text style={styles.title}>
          {item.title}
        </Text>

        <Text style={styles.message}>
          {item.message}
        </Text>

        <Text style={styles.time}>
          {item.time}
        </Text>

      </View>

    </Animated.View>
  );

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>
        Notifications
      </Text>

      {/* Notification List */}
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ff6600',
    marginTop: 40,
    marginBottom: 30,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#fff3eb',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 24,
  },

  content: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  message: {
    fontSize: 15,
    color: '#666',
    marginBottom: 8,
  },

  time: {
    fontSize: 13,
    color: '#999',
  },

});