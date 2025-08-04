// screens/RestaurantFinderScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  Alert
} from 'react-native';
import { COLORS } from '../constants/Colors';
import * as Location from 'expo-location';
import Icon from 'react-native-vector-icons/Feather';

export default function RestaurantFinderScreen() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentLocation();
    loadRestaurants();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location access is required to find nearby restaurants');
        return;
      }
      
      const location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location.coords);
    } catch (error) {
      console.error('Location error:', error);
    }
  };

  const loadRestaurants = () => {
    // Mock data - Replace with Google Places API integration
    const mockRestaurants = [
      {
        id: '1',
        name: 'Sadhya Restaurant',
        cuisine: 'Kerala Traditional',
        distance: 1.2,
        cost: 3,
        rating: 4.5,
        speciality: 'Banana Leaf Meals',
        verified: true,
        address: '123 Chapel St, Prahran',
        image: 'https://via.placeholder.com/300x150',
        openNow: true
      },
      {
        id: '2',
        name: 'Malabar Spice',
        cuisine: 'North Kerala',
        distance: 2.8,
        cost: 2,
        rating: 4.3,
        speciality: 'Fish Curry',
        verified: true,
        address: '456 High St, Northcote',
        image: 'https://via.placeholder.com/300x150',
        openNow: true
      },
      {
        id: '3',
        name: 'Coconut Grove',
        cuisine: 'South Indian',
        distance: 4.5,
        cost: 2,
        rating: 4.1,
        speciality: 'Appam & Stew',
        verified: false,
        address: '789 Swan St, Richmond',
        image: 'https://via.placeholder.com/300x150',
        openNow: false
      }
    ];
    setRestaurants(mockRestaurants);
    setLoading(false);
  };

  const getCostIndicator = (cost) => {
    return '💲'.repeat(cost) + '💲'.repeat(4 - cost).replace(/💲/g, '○');
  };

  const renderRestaurant = ({ item }) => (
    <TouchableOpacity style={styles.restaurantCard}>
      <Image source={{ uri: item.image }} style={styles.restaurantImage} />
      <View style={styles.restaurantInfo}>
        <View style={styles.restaurantHeader}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          {item.verified && (
            <View style={styles.verifiedBadge}>
              <Icon name="check" size={12} color={COLORS.white} />
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
        </View>
        
        <Text style={styles.cuisine}>{item.cuisine}</Text>
        <Text style={styles.speciality}>Famous for: {item.speciality}</Text>
        
        <View style={styles.restaurantMeta}>
          <View style={styles.metaItem}>
            <Icon name="map-pin" size={14} color={COLORS.gray} />
            <Text style={styles.metaText}>{item.distance} km</Text>
          </View>
          
          <View style={styles.metaItem}>
            <Text style={styles.costText}>{getCostIndicator(item.cost)}</Text>
          </View>
          
          <View style={styles.metaItem}>
            <Icon name="star" size={14} color="#FFD700" />
            <Text style={styles.metaText}>{item.rating}</Text>
          </View>
          
          <View style={[styles.statusDot, { backgroundColor: item.openNow ? COLORS.accent : COLORS.gray }]} />
          <Text style={[styles.statusText, { color: item.openNow ? COLORS.accent : COLORS.gray }]}>
            {item.openNow ? 'Open' : 'Closed'}
          </Text>
        </View>
        
        <Text style={styles.address}>{item.address}</Text>
      </View>
    </TouchableOpacity>
  );

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.speciality.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color={COLORS.gray} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search restaurants, dishes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.gray}
        />
      </View>

      {/* Filter Tags */}
      <View style={styles.filterTags}>
        <TouchableOpacity style={[styles.filterTag, styles.activeFilter]}>
          <Text style={[styles.filterText, styles.activeFilterText]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTag}>
          <Text style={styles.filterText}>Verified</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTag}>
          <Text style={styles.filterText}>Open Now</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTag}>
          <Text style={styles.filterText}>Nearby</Text>
        </TouchableOpacity>
      </View>

      {/* Restaurants List */}
      <FlatList
        data={filteredRestaurants}
        renderItem={renderRestaurant}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.restaurantsList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: COLORS.dark,
  },
  filterTags: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterTag: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.light,
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: 14,
    color: COLORS.gray,
    fontWeight: '500',
  },
  activeFilterText: {
    color: COLORS.white,
  },
  restaurantsList: {
    paddingHorizontal: 20,
  },
  restaurantCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  restaurantImage: {
    width: '100%',
    height: 150,
  },
  restaurantInfo: {
    padding: 15,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    flex: 1,
  },
  verifiedBadge: {
    backgroundColor: COLORS.accent,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  verifiedText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  cuisine: {
    fontSize: 14,
    color: COLORS.secondary,
    marginBottom: 5,
  },
  speciality: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 15,
    fontStyle: 'italic',
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.gray,
    marginLeft: 3,
  },
  costText: {
    fontSize: 14,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  address: {
    fontSize: 13,
    color: COLORS.gray,
  },
});