// screens/ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
  Alert
} from 'react-native';
import { COLORS } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Feather';

export default function ProfileScreen() {
  const [user, setUser] = useState({
    name: 'Arjun Krishna',
    email: 'arjun.krishna@email.com',
    phone: '+61 4XX XXX XXX',
    city: 'Melbourne',
    district: 'Ernakulam',
    visaStatus: 'Student',
    skills: ['React Native', 'Photography', 'Cricket'],
    profilePic: 'https://via.placeholder.com/150'
  });
  
  const [settings, setSettings] = useState({
    notifications: true,
    locationSharing: true,
    dataConsent: false,
    biometricLogin: true
  });

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing functionality would be implemented here.');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {} }
      ]
    );
  };

  const toggleSetting = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  return (
    <ScrollView style={profileStyles.container}>
      {/* Profile Header */}
      <View style={profileStyles.profileHeader}>
        <Image source={{ uri: user.profilePic }} style={profileStyles.profilePic} />
        <View style={profileStyles.profileInfo}>
          <Text style={profileStyles.userName}>{user.name}</Text>
          <Text style={profileStyles.userEmail}>{user.email}</Text>
          <View style={profileStyles.locationRow}>
            <Icon name="map-pin" size={14} color={COLORS.gray} />
            <Text style={profileStyles.userLocation}>{user.city}</Text>
          </View>
          <Text style={profileStyles.userDistrict}>From {user.district}, Kerala</Text>
        </View>
        <TouchableOpacity 
          style={profileStyles.editButton}
          onPress={handleEditProfile}
        >
          <Icon name="edit-2" size={18} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      {/* User Details */}
      <View style={profileStyles.section}>
        <Text style={profileStyles.sectionTitle}>Personal Information</Text>
        
        <View style={profileStyles.infoRow}>
          <Text style={profileStyles.infoLabel}>Phone</Text>
          <Text style={profileStyles.infoValue}>{user.phone}</Text>
        </View>
        
        <View style={profileStyles.infoRow}>
          <Text style={profileStyles.infoLabel}>Visa Status</Text>
          <Text style={profileStyles.infoValue}>{user.visaStatus}</Text>
        </View>
        
        <View style={profileStyles.infoRow}>
          <Text style={profileStyles.infoLabel}>Skills</Text>
          <View style={profileStyles.skillsContainer}>
            {user.skills.map((skill, index) => (
              <View key={index} style={profileStyles.skillTag}>
                <Text style={profileStyles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Settings */}
      <View style={profileStyles.section}>
        <Text style={profileStyles.sectionTitle}>Settings</Text>
        
        <View style={profileStyles.settingRow}>
          <Text style={profileStyles.settingLabel}>Push Notifications</Text>
          <Switch
            value={settings.notifications}
            onValueChange={() => toggleSetting('notifications')}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={settings.notifications ? COLORS.white : COLORS.light}
          />
        </View>
        
        <View style={profileStyles.settingRow}>
          <Text style={profileStyles.settingLabel}>Location Sharing</Text>
          <Switch
            value={settings.locationSharing}
            onValueChange={() => toggleSetting('locationSharing')}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={settings.locationSharing ? COLORS.white : COLORS.light}
          />
        </View>
        
        <View style={profileStyles.settingRow}>
          <Text style={profileStyles.settingLabel}>Biometric Login</Text>
          <Switch
            value={settings.biometricLogin}
            onValueChange={() => toggleSetting('biometricLogin')}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={settings.biometricLogin ? COLORS.white : COLORS.light}
          />
        </View>
        
        <View style={profileStyles.settingRow}>
          <View style={profileStyles.settingTextContainer}>
            <Text style={profileStyles.settingLabel}>Data Consent</Text>
            <Text style={profileStyles.settingSubtext}>Share data with Kerala diaspora researchers</Text>
          </View>
          <Switch
            value={settings.dataConsent}
            onValueChange={() => toggleSetting('dataConsent')}
            trackColor={{ false: COLORS.gray, true: COLORS.secondary }}
            thumbColor={settings.dataConsent ? COLORS.white : COLORS.light}
          />
        </View>
      </View>

      {/* Menu Options */}
      <View style={profileStyles.section}>
        <TouchableOpacity style={profileStyles.menuItem}>
          <Icon name="shield" size={20} color={COLORS.gray} />
          <Text style={profileStyles.menuText}>Privacy & Security</Text>
          <Icon name="chevron-right" size={20} color={COLORS.gray} />
        </TouchableOpacity>
        
        <TouchableOpacity style={profileStyles.menuItem}>
          <Icon name="help-circle" size={20} color={COLORS.gray} />
          <Text style={profileStyles.menuText}>Help & Support</Text>
          <Icon name="chevron-right" size={20} color={COLORS.gray} />
        </TouchableOpacity>
        
        <TouchableOpacity style={profileStyles.menuItem}>
          <Icon name="info" size={20} color={COLORS.gray} />
          <Text style={profileStyles.menuText}>About CommunityWave</Text>
          <Icon name="chevron-right" size={20} color={COLORS.gray} />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity 
        style={profileStyles.logoutButton}
        onPress={handleLogout}
      >
        <Icon name="log-out" size={20} color="#FF4444" />
        <Text style={profileStyles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  profileHeader: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginBottom: 15,
  },
  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 3,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  userLocation: {
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 5,
  },
  userDistrict: {
    fontSize: 14,
    color: COLORS.secondary,
  },
  editButton: {
    padding: 10,
  },
  section: {
    backgroundColor: COLORS.white,
    marginBottom: 15,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  infoLabel: {
    fontSize: 16,
    color: COLORS.dark,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: COLORS.gray,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    justifyContent: 'flex-end',
  },
  skillTag: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 5,
    marginBottom: 5,
  },
  skillText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '500',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  settingLabel: {
    fontSize: 16,
    color: COLORS.dark,
    fontWeight: '500',
  },
  settingTextContainer: {
    flex: 1,
  },
  settingSubtext: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  menuText: {
    fontSize: 16,
    color: COLORS.dark,
    marginLeft: 15,
    flex: 1,
  },
  logoutButton: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 15,
    borderRadius: 10,
  },
  logoutText: {
    color: '#FF4444',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
