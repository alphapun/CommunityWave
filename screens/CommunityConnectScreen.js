import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Switch,
  Alert,
  Dimensions
} from 'react-native';
import { COLORS } from '../constants/Colors';
import * as Location from 'expo-location';
import Icon from 'react-native-vector-icons/Feather';

const { width } = Dimensions.get('window');

export default function CommunityConnectScreen({ navigation }) {
  const [users, setUsers] = useState([
    {
      id: '1',
      name: 'Arjun Krishna',
      city: 'Melbourne',
      district: 'Ernakulam',
      profilePic: 'https://via.placeholder.com/150',
      hobbies: ['Photography', 'Cricket', 'Cooking'],
      distance: 2.5
    }
  ]);
  const [isLocationEnabled, setIsLocationEnabled] = useState(true);
  const [discoveryEnabled, setDiscoveryEnabled] = useState(true);

  const renderUserCard = ({ item }) => (
    <View style={styles.userCard}>
      <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userLocation}>
          <Icon name="map-pin" size={12} color={COLORS.gray} /> {item.city}
        </Text>
        <Text style={styles.userDistrict}>From {item.district}</Text>
        <Text style={styles.distance}>{item.distance} km away</Text>
        
        <View style={styles.hobbiesContainer}>
          {item.hobbies.map((hobby, index) => (
            <View key={index} style={styles.hobbyTag}>
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}
        </View>
        
        <TouchableOpacity style={styles.connectButton}>
          <Icon name="message-circle" size={16} color={COLORS.white} />
          <Text style={styles.connectText}>Connect</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.privacyControls}>
        <View style={styles.privacyItem}>
          <Text style={styles.privacyLabel}>Location Sharing</Text>
          <Switch
            value={isLocationEnabled}
            onValueChange={setIsLocationEnabled}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={isLocationEnabled ? COLORS.white : COLORS.light}
          />
        </View>
        <View style={styles.privacyItem}>
          <Text style={styles.privacyLabel}>Discoverable</Text>
          <Switch
            value={discoveryEnabled}
            onValueChange={setDiscoveryEnabled}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={discoveryEnabled ? COLORS.white : COLORS.light}
          />
        </View>
      </View>

      <FlatList
        data={users}
        renderItem={renderUserCard}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.usersList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  privacyControls: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginBottom: 10,
  },
  privacyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  privacyLabel: {
    fontSize: 16,
    color: COLORS.dark,
    fontWeight: '500',
  },
  usersList: {
    paddingHorizontal: 20,
  },
  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  userLocation: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 3,
  },
  userDistrict: {
    fontSize: 14,
    color: COLORS.secondary,
    marginBottom: 5,
  },
  distance: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 10,
  },
  hobbiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  hobbyTag: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 5,
    marginBottom: 5,
  },
  hobbyText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '500',
  },
  connectButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  connectText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: 5,
  },
});