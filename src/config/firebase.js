import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyD8IPksvJ1k5l0yxG-wBMsLbUfy-ZPZias",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "linkify-1ff96.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "linkify-1ff96",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "linkify-1ff96.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "746077962216",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:746077962216:web:48591b89b12c22276c6e5d",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-YP9DEZFDXP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Analytics (optional)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}
export { analytics };

export default app;