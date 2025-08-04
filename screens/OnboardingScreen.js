// screens/OnboardingScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Alert
} from 'react-native';
import { COLORS } from '../constants/Colors';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isMalayali, setIsMalayali] = useState(null);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
  };

  const handleMalayaliConfirmation = (answer) => {
    setIsMalayali(answer);
    if (!answer) {
      Alert.alert(
        'Access Restricted',
        'CommunityWave is exclusively for Malayalis in Australia. Thank you for your interest!',
        [{ text: 'OK', onPress: () => {} }]
      );
      return;
    }
  };

  const handleContinue = async () => {
    if (isMalayali) {
      // **REMOVED: navigation.replace('Main');**
      // Instead, we just update the state that will trigger the navigation in App.js
      try {
        await AsyncStorage.setItem('hasLaunched', 'true');
        // The App.js's useEffect will detect this change on the next launch,
        // or you can pass a callback from App.js to update isFirstLaunch state immediately.
      } catch (e) {
        console.error('Failed to set hasLaunched:', e);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>CommunityWave</Text>
        <Text style={styles.subtitle}>Kerala Community in Australia</Text>
        
        {/* Language Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Language</Text>
          <View style={styles.languageButtons}>
            <TouchableOpacity
              style={[
                styles.languageButton,
                selectedLanguage === 'english' && styles.selectedButton
              ]}
              onPress={() => handleLanguageSelect('english')}
            >
              <Text style={[
                styles.languageText,
                selectedLanguage === 'english' && styles.selectedText
              ]}>
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.languageButton,
                selectedLanguage === 'malayalam' && styles.selectedButton
              ]}
              onPress={() => handleLanguageSelect('malayalam')}
            >
              <Text style={[
                styles.languageText,
                selectedLanguage === 'malayalam' && styles.selectedText
              ]}>
                മലയാളം
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Malayali Confirmation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Are you a Malayali in Australia?</Text>
          <View style={styles.confirmationButtons}>
            <TouchableOpacity
              style={[
                styles.confirmationButton,
                isMalayali === true && styles.selectedButton
              ]}
              onPress={() => handleMalayaliConfirmation(true)}
            >
              <Text style={[
                styles.confirmationText,
                isMalayali === true && styles.selectedText
              ]}>
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.confirmationButton,
                isMalayali === false && styles.selectedButton
              ]}
              onPress={() => handleMalayaliConfirmation(false)}
            >
              <Text style={[
                styles.confirmationText,
                isMalayali === false && styles.selectedText
              ]}>
                No
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Continue Button */}
        {isMalayali && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.light,
    marginBottom: 50,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 20,
    textAlign: 'center',
  },
  languageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  languageButton: {
    flex: 0.45,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedButton: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.secondary,
  },
  languageText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  selectedText: {
    color: COLORS.primary,
  },
  confirmationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  confirmationButton: {
    flex: 0.45,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  confirmationText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  continueButton: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  continueText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});