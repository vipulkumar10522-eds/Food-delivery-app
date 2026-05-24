import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import Animated, {
  FadeInDown,
} from 'react-native-reanimated';

import foodItems from '../data/products';


export default function HomeScreen({ navigation }) {

  const [loading, setLoading] = useState(true); 
  useEffect(() => {

  setTimeout(() => {
    setLoading(false);
  }, 2000);

}, []);          
  const [search, setSearch] = useState('');
  const filteredFoods = foodItems.filter((item) =>
    item.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  const renderItem = ({ item }) => (
    <Animated.View entering={FadeInDown.duration(500)}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('product')}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />
        <View style={styles.cardContent}>
          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.foodPrice}>{item.price}</Text>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  if (loading) {

  return (

    <View style={styles.loaderContainer}>

      <ActivityIndicator
        size="large"
        color="#ff6600"
      />

      <Text style={styles.loadingText}>
        Loading delicious food...
      </Text>

    </View>

  );
}
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Food Delivery</Text>
      </View>

      {/* Search */}
      <TextInput
        placeholder="Search food..."
        style={styles.searchBar}
      />

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
      >

        <View style={styles.category}>
          <Text style={styles.categoryText}>Burger</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryText}>Pizza</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryText}>Pasta</Text>
        </View>

        <View style={styles.category}>
          <Text style={styles.categoryText}>Drinks</Text>
        </View>

      </ScrollView>

      {/* Food List */}
      <FlatList
        data={foodItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fff',
},

loadingText: {
  marginTop: 20,
  fontSize: 18,
  color: '#ff6600',
  fontWeight: 'bold',
},

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },

  header: {
    marginTop: 40,
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff6600',
  },

  searchBar: {
    backgroundColor: '#f2f2f2',
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  categoriesContainer: {
    marginBottom: 20,
  },

  category: {
    backgroundColor: '#ff6600',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },

  categoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 180,
  },

  cardContent: {
    padding: 15,
  },

  foodName: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  foodPrice: {
    fontSize: 16,
    color: '#666',
    marginVertical: 8,
  },

  addButton: {
    backgroundColor: '#ff6600',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

});
