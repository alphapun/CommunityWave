// config/firebase.js
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyD6pf7WzFlBpwDvpj1VlCxC0pOp-6D-PXg",
  authDomain: "communitywave-b7c03.firebaseapp.com",
  projectId: "communitywave-b7c03",
  storageBucket: "communitywave-b7c03.firebasestorage.app",
  messagingSenderId: "1080728258271",
  appId: "1:1080728258271:web:a665bab4c269818d350b6a",
  measurementId: "G-EW1206HDE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);
export const storage = getStorage(app);
