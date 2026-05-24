import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function TrackingScreen() {

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>
        Order Tracking
      </Text>

      {/* Order ID */}
      <View style={styles.orderCard}>
        <Text style={styles.orderId}>
          Order ID: #FD12345
        </Text>

        <Text style={styles.orderTime}>
          Estimated Delivery: 30 mins
        </Text>
      </View>

      {/* Tracking Steps */}

      <View style={styles.stepContainer}>

        <View style={styles.activeCircle} />
        <View style={styles.line} />

        <View style={styles.stepTextContainer}>
          <Text style={styles.activeTitle}>
            Order Placed
          </Text>

          <Text style={styles.subText}>
            Your order has been placed successfully
          </Text>
        </View>

      </View>

      <View style={styles.stepContainer}>

        <View style={styles.activeCircle} />
        <View style={styles.line} />

        <View style={styles.stepTextContainer}>
          <Text style={styles.activeTitle}>
            Preparing Food
          </Text>

          <Text style={styles.subText}>
            Restaurant is preparing your food
          </Text>
        </View>

      </View>

      <View style={styles.stepContainer}>

        <View style={styles.inactiveCircle} />
        <View style={styles.line} />

        <View style={styles.stepTextContainer}>
          <Text style={styles.inactiveTitle}>
            Out For Delivery
          </Text>

          <Text style={styles.subText}>
            Delivery partner will pick your order
          </Text>
        </View>

      </View>

      <View style={styles.stepContainer}>

        <View style={styles.inactiveCircle} />

        <View style={styles.stepTextContainer}>
          <Text style={styles.inactiveTitle}>
            Delivered
          </Text>

          <Text style={styles.subText}>
            Enjoy your meal 🍔
          </Text>
        </View>

      </View>

    </ScrollView>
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

  orderCard: {
    backgroundColor: '#fff3eb',
    padding: 20,
    borderRadius: 15,
    marginBottom: 40,
  },

  orderId: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  orderTime: {
    fontSize: 16,
    color: '#666',
  },

  stepContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },

  activeCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ff6600',
    marginTop: 5,
  },

  inactiveCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ddd',
    marginTop: 5,
  },

  line: {
    width: 2,
    height: 70,
    backgroundColor: '#ddd',
    marginLeft: -11,
    marginTop: 25,
  },

  stepTextContainer: {
    marginLeft: 20,
    flex: 1,
  },

  activeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6600',
  },

  inactiveTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#999',
  },

  subText: {
    fontSize: 15,
    color: '#666',
    marginTop: 5,
  },

});
