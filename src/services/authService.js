import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';

// Firebase error code to user-friendly message mapping
const getErrorMessage = (errorCode) => {
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return 'Email already in use';
    case 'auth/invalid-email':
      return 'Invalid email address';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password';
    case 'auth/popup-closed-by-user':
      return 'Sign-in cancelled';
    case 'auth/network-request-failed':
      return 'Network error. Please try again';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later';
    case 'auth/user-disabled':
      return 'This account has been disabled';
    default:
      return 'An error occurred. Please try again';
  }
};

export const authService = {
  // Sign up with email and password
  signUp: async (email, password, name) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update the user's display name
      await updateProfile(user, {
        displayName: name
      });
      
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          displayName: name,
          photoURL: user.photoURL
        }
      };
    } catch (error) {
      console.error('Sign up error:', error);
      return { 
        success: false, 
        error: getErrorMessage(error.code) 
      };
    }
  },

  // Sign in with email and password
  signIn: async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL
        }
      };
    } catch (error) {
      console.error('Sign in error:', error);
      return { 
        success: false, 
        error: getErrorMessage(error.code) 
      };
    }
  },

  // Sign in with Google
  signInWithGoogle: async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      return { 
        success: true, 
        user: {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL
        },
        isNewUser: result._tokenResponse?.isNewUser || false
      };
    } catch (error) {
      console.error('Google sign in error:', error);
      
      // Handle popup closed by user (not really an error)
      if (error.code === 'auth/popup-closed-by-user') {
        return { success: false, cancelled: true };
      }
      
      return { 
        success: false, 
        error: getErrorMessage(error.code) 
      };
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { 
        success: false, 
        error: 'Failed to sign out. Please try again.' 
      };
    }
  }
};