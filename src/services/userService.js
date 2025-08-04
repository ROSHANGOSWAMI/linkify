import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { generateDefaultAvatar } from '../utils/avatarUtils';

export const userService = {
  // Create user profile in Firestore
  createProfile: async (uid, profileData) => {
    try {
      const userRef = doc(db, 'users', uid);
      
      const profile = {
        uid,
        email: profileData.email,
        name: profileData.displayName || profileData.name,
        bio: profileData.bio || 'New member of the community',
        avatar: profileData.photoURL || generateDefaultAvatar(profileData.displayName || profileData.name, profileData.email),
        provider: profileData.provider || 'email',
        joinDate: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      await setDoc(userRef, profile);
      
      return { 
        success: true, 
        profile: {
          ...profile,
          joinDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date()
        }
      };
    } catch (error) {
      console.error('Create profile error:', error);
      return { 
        success: false, 
        error: 'Failed to create user profile' 
      };
    }
  },

  // Get user profile from Firestore
  getProfile: async (uid) => {
    try {
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const data = userSnap.data();
        return { 
          success: true, 
          profile: {
            ...data,
            // Convert Firestore timestamps to Date objects
            joinDate: data.joinDate?.toDate() || new Date(),
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date()
          }
        };
      } else {
        return { 
          success: false, 
          error: 'User profile not found' 
        };
      }
    } catch (error) {
      console.error('Get profile error:', error);
      return { 
        success: false, 
        error: 'Failed to retrieve user profile' 
      };
    }
  },

  // Update user profile in Firestore
  updateProfile: async (uid, updates) => {
    try {
      const userRef = doc(db, 'users', uid);
      
      const updateData = {
        ...updates,
        updatedAt: serverTimestamp()
      };
      
      await updateDoc(userRef, updateData);
      
      return { success: true };
    } catch (error) {
      console.error('Update profile error:', error);
      return { 
        success: false, 
        error: 'Failed to update user profile' 
      };
    }
  },

  // Check if user profile exists
  profileExists: async (uid) => {
    try {
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      return userSnap.exists();
    } catch (error) {
      console.error('Profile exists check error:', error);
      return false;
    }
  }
};