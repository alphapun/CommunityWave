// App.js - Main App Component (Fixed)
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import Icon from 'react-native-vector-icons/Feather';

// Import constants and config (no circular imports)
import { COLORS } from './constants/Colors';

// Import Screens
import OnboardingScreen from './screens/OnboardingScreen';
import CommunityConnectScreen from './screens/CommunityConnectScreen';
import JobDiscoveryScreen from './screens/JobDiscoveryScreen';
import RestaurantFinderScreen from './screens/RestaurantFinderScreen';
import EventHubScreen from './screens/EventHubScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Custom Tab Bar Icon Component
const TabIcon = ({ name, color, size }) => (
  <Icon name={name} size={size} color={color} />
);

// Main Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          
          switch (route.name) {
            case 'Community':
              iconName = 'users';
              break;
            case 'Jobs':
              iconName = 'briefcase';
              break;
            case 'Restaurants':
              iconName = 'map-pin';
              break;
            case 'Events':
              iconName = 'calendar';
              break;
            case 'Profile':
              iconName = 'user';
              break;
            default:
              iconName = 'circle';
          }
          
          return <TabIcon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.light,
          paddingBottom: Platform.OS === 'ios' ? 20 : 5,
          height: Platform.OS === 'ios' ? 85 : 60,
        },
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Community" 
        component={CommunityConnectScreen}
        options={{ title: 'Connect' }}
      />
      <Tab.Screen 
        name="Jobs" 
        component={JobDiscoveryScreen}
        options={{ title: 'Jobs' }}
      />
      <Tab.Screen 
        name="Restaurants" 
        component={RestaurantFinderScreen}
        options={{ title: 'Food' }}
      />
      <Tab.Screen 
        name="Events" 
        component={EventHubScreen}
        options={{ title: 'Events' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

// Main App Component
export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Set to true for testing
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    checkFirstLaunch();
    checkBiometricAuth();
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasLaunched = await AsyncStorage.getItem('hasLaunched');
      if (hasLaunched === null) {
        setIsFirstLaunch(true);
        await AsyncStorage.setItem('hasLaunched', 'true');
      } else {
        setIsFirstLaunch(false);
      }
    } catch (error) {
      console.error('Error checking first launch:', error);
      setIsFirstLaunch(false);
    }
  };

  const checkBiometricAuth = async () => {
    try {
      const biometricEnabled = await AsyncStorage.getItem('biometricEnabled');
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      
      if (biometricEnabled === 'true' && hasHardware && isEnrolled) {
        setIsBiometricEnabled(true);
        await authenticateWithBiometrics();
      } else {
        setIsAppReady(true);
      }
    } catch (error) {
      console.error('Error checking biometric auth:', error);
      setIsAppReady(true);
    }
  };

  const authenticateWithBiometrics = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access CommunityWave',
        cancelLabel: 'Cancel',
        fallbackLabel: 'Use Password',
      });
      
      if (result.success) {
        setIsAuthenticated(true);
      }
      setIsAppReady(true);
    } catch (error) {
      console.error('Biometric authentication error:', error);
      setIsAppReady(true);
    }
  };

  if (!isAppReady) {
    return null; // Show loading screen
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isFirstLaunch ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}