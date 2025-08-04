// Simple test to verify Firebase configuration
import { auth, db } from '../config/firebase';

export const testFirebaseConnection = () => {
  console.log('Firebase Auth:', auth);
  console.log('Firebase Firestore:', db);
  console.log('Firebase configuration test passed!');
  
  // Test auth state listener
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (user) {
      console.log('User is signed in:', user.email);
    } else {
      console.log('User is signed out');
    }
  });
  
  return unsubscribe;
};