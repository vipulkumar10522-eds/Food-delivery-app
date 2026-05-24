import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView
} from 'react-native';

export default function ProfileScreen() {

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>
        My Profile
      </Text>

      {/* Profile Card */}
      <View style={styles.profileCard}>

        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
          }}
          style={styles.profileImage}
        />

        <Text style={styles.name}>
          Vipul Kumar
        </Text>

        <Text style={styles.info}>
          vipul@email.com
        </Text>

        <Text style={styles.info}>
          +91 9876543210
        </Text>

      </View>

      {/* Menu Options */}

      <TouchableOpacity style={styles.menuCard}>
        <Text style={styles.menuText}>
          📦 My Orders
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuCard}>
        <Text style={styles.menuText}>
          📍 Saved Addresses
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuCard}>
        <Text style={styles.menuText}>
          💳 Payment Methods
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuCard}>
        <Text style={styles.menuText}>
          ⚙️ Settings
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuCard}>
        <Text style={styles.menuText}>
          ❓ Help & Support
        </Text>
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>
          Logout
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

  profileCard: {
    backgroundColor: '#fff3eb',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 30,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  info: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },

  menuCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  menuText: {
    fontSize: 18,
    fontWeight: '600',
  },

  logoutButton: {
    backgroundColor: '#ff6600',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },

  logoutText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

});