import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function NotificationCard({
  title,
  message,
  time
}) {

  return (

    <View style={styles.card}>

      <Text style={styles.title}>
        🔔 {title}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <Text style={styles.time}>
        {time}
      </Text>

    </View>

  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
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