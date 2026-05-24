import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView
} from 'react-native';

export default function CheckoutScreen({ navigation }) {

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>Checkout</Text>

      {/* Delivery Address */}
      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Delivery Address
        </Text>

        <TextInput
          placeholder="Enter Full Address"
          multiline
          style={styles.addressInput}
        />

      </View>

      {/* Payment Method */}
      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Payment Method
        </Text>

        <TouchableOpacity style={styles.paymentCard}>
          <Text style={styles.paymentText}>
            💳 UPI Payment
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.paymentCard}>
          <Text style={styles.paymentText}>
            💵 Cash On Delivery
          </Text>
        </TouchableOpacity>

      </View>

      {/* Order Summary */}
      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          Order Summary
        </Text>

        <View style={styles.summaryRow}>
          <Text>Items Total</Text>
          <Text>₹447</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text>Delivery Fee</Text>
          <Text>₹40</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.totalText}>Grand Total</Text>
          <Text style={styles.totalText}>₹487</Text>
        </View>

      </View>

      {/* Place Order Button */}
      <TouchableOpacity style={styles.orderButton}>
        <Text style={styles.orderButtonText}>
          Place Order
        </Text>
      </TouchableOpacity>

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

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  addressInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    height: 120,
    textAlignVertical: 'top',
  },

  paymentCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
  },

  paymentText: {
    fontSize: 18,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  orderButton: {
    backgroundColor: '#ff6600',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 40,
  },

  orderButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

});