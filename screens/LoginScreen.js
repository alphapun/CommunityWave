// screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView
} from 'react-native';
import { COLORS } from '../constants/Colors';
import Icon from 'react-native-vector-icons/Feather';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      // Firebase authentication would go here
      // const result = await signInWithEmailAndPassword(auth, email, password);
      
      // For demo purposes, simulate login
      setTimeout(() => {
        setIsLoading(false);
        navigation.replace('Main');
      }, 1000);
      
    } catch (error) {
      setIsLoading(false);
      Alert.alert('Login Failed', error.message);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Password reset functionality would be implemented here.');
  };

  const handleGoogleLogin = () => {
    Alert.alert('Google Login', 'Google authentication would be implemented here.');
  };

  const handleRegister = () => {
    Alert.alert('Register', 'Registration flow would be implemented here.');
  };

  return (
    <SafeAreaView style={loginStyles.container}>
      <View style={loginStyles.content}>
        {/* Logo/Title */}
        <View style={loginStyles.header}>
          <Text style={loginStyles.title}>Welcome Back</Text>
          <Text style={loginStyles.subtitle}>Sign in to CommunityWave</Text>
        </View>

        {/* Login Form */}
        <View style={loginStyles.form}>
          <View style={loginStyles.inputContainer}>
            <Icon name="mail" size={20} color={COLORS.gray} style={loginStyles.inputIcon} />
            <TextInput
              style={loginStyles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.gray}
            />
          </View>

          <View style={loginStyles.inputContainer}>
            <Icon name="lock" size={20} color={COLORS.gray} style={loginStyles.inputIcon} />
            <TextInput
              style={loginStyles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor={COLORS.gray}
            />
          </View>

          <TouchableOpacity 
            style={loginStyles.forgotButton}
            onPress={handleForgotPassword}
          >
            <Text style={loginStyles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={loginStyles.loginButton}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={loginStyles.loginButtonText}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          <View style={loginStyles.divider}>
            <View style={loginStyles.dividerLine} />
            <Text style={loginStyles.dividerText}>OR</Text>
            <View style={loginStyles.dividerLine} />
          </View>

          <TouchableOpacity 
            style={loginStyles.googleButton}
            onPress={handleGoogleLogin}
          >
            <Icon name="globe" size={20} color={COLORS.primary} />
            <Text style={loginStyles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
        </View>

        {/* Register Link */}
        <View style={loginStyles.footer}>
          <Text style={loginStyles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleRegister}>
            <Text style={loginStyles.registerText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.light,
  },
  form: {
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: COLORS.dark,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotText: {
    color: COLORS.light,
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },
  loginButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.light,
  },
  dividerText: {
    color: COLORS.light,
    marginHorizontal: 15,
    fontSize: 14,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderRadius: 10,
  },
  googleButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.light,
    fontSize: 14,
  },
  registerText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});