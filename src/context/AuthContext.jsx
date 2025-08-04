import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Listen to Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in
        try {
          // Get user profile from Firestore
          const profileResult = await userService.getProfile(firebaseUser.uid);
          
          if (profileResult.success) {
            // Use profile from Firestore
            setUser({
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: profileResult.profile.name,
              bio: profileResult.profile.bio,
              avatar: profileResult.profile.avatar || firebaseUser.photoURL,
              joinDate: profileResult.profile.joinDate,
              isCurrentUser: true
            });
          } else {
            // Profile doesn't exist, create basic user object
            setUser({
              id: firebaseUser.uid,
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || 'User',
              bio: 'New member of the community',
              avatar: firebaseUser.photoURL,
              joinDate: new Date(),
              isCurrentUser: true
            });
          }
        } catch (error) {
          console.error('Error loading user profile:', error);
          // Fallback to basic Firebase user data
          setUser({
            id: firebaseUser.uid,
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User',
            bio: 'New member of the community',
            avatar: firebaseUser.photoURL,
            joinDate: new Date(),
            isCurrentUser: true
          });
        }
      } else {
        // User is signed out
        setUser(null);
      }
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const register = async (userData) => {
    setIsLoading(true);
    
    try {
      // Register with Firebase
      const result = await authService.signUp(userData.email, userData.password, userData.name);
      
      if (result.success) {
        // Create user profile in Firestore
        const profileData = {
          email: result.user.email,
          displayName: result.user.displayName,
          name: result.user.displayName,
          bio: userData.bio || 'New member of the community',
          photoURL: result.user.photoURL,
          provider: 'email'
        };
        
        await userService.createProfile(result.user.uid, profileData);
        
        setIsLoading(false);
        return { success: true };
      } else {
        setIsLoading(false);
        return result;
      }
    } catch (error) {
      console.error('Registration error:', error);
      setIsLoading(false);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    
    try {
      const result = await authService.signIn(email, password);
      setIsLoading(false);
      return result;
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    
    try {
      const result = await authService.signInWithGoogle();
      
      if (result.success && !result.cancelled) {
        // Check if user profile exists, if not create one
        const profileExists = await userService.profileExists(result.user.uid);
        
        if (!profileExists) {
          const profileData = {
            email: result.user.email,
            displayName: result.user.displayName,
            name: result.user.displayName,
            photoURL: result.user.photoURL,
            provider: 'google'
          };
          
          await userService.createProfile(result.user.uid, profileData);
        }
        
        setIsLoading(false);
        return { success: true };
      } else {
        setIsLoading(false);
        return result;
      }
    } catch (error) {
      console.error('Google sign in error:', error);
      setIsLoading(false);
      return { success: false, error: 'Google sign in failed. Please try again.' };
    }
  };

  const logout = async () => {
    try {
      await authService.signOut();
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: 'Logout failed. Please try again.' };
    }
  };

  const updateProfile = async (updates) => {
    if (!user) return { success: false, error: 'No user logged in' };
    
    try {
      // Update profile in Firestore
      const result = await userService.updateProfile(user.uid, updates);
      
      if (result.success) {
        // Update local user state
        setUser(prevUser => ({ ...prevUser, ...updates }));
        return { success: true };
      } else {
        return result;
      }
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error: 'Failed to update profile. Please try again.' };
    }
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    signInWithGoogle,
    logout,
    updateProfile,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};