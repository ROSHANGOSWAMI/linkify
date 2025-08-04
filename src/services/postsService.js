import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  updateDoc, 
  arrayUnion, 
  arrayRemove,
  query, 
  orderBy, 
  serverTimestamp,
  getDoc
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const postsService = {
  // Create a new post
  createPost: async (userId, content, userProfile) => {
    try {
      const postsRef = collection(db, 'posts');
      
      const postData = {
        userId,
        content: content.trim(),
        author: {
          uid: userProfile.uid,
          name: userProfile.name,
          avatar: userProfile.avatar,
          email: userProfile.email
        },
        likes: [],
        comments: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      const docRef = await addDoc(postsRef, postData);
      
      return { 
        success: true, 
        postId: docRef.id,
        post: {
          id: docRef.id,
          ...postData,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      };
    } catch (error) {
      console.error('Create post error:', error);
      return { 
        success: false, 
        error: 'Failed to create post' 
      };
    }
  },

  // Get all posts
  getAllPosts: async () => {
    try {
      const postsRef = collection(db, 'posts');
      const q = query(postsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const posts = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        posts.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        });
      });
      
      return { success: true, posts };
    } catch (error) {
      console.error('Get posts error:', error);
      return { 
        success: false, 
        error: 'Failed to fetch posts',
        posts: []
      };
    }
  },

  // Like/Unlike a post
  toggleLike: async (postId, userId) => {
    try {
      const postRef = doc(db, 'posts', postId);
      const postSnap = await getDoc(postRef);
      
      if (!postSnap.exists()) {
        return { success: false, error: 'Post not found' };
      }
      
      const postData = postSnap.data();
      const likes = postData.likes || [];
      const isLiked = likes.includes(userId);
      
      if (isLiked) {
        // Unlike the post
        await updateDoc(postRef, {
          likes: arrayRemove(userId),
          updatedAt: serverTimestamp()
        });
        return { success: true, liked: false, likesCount: likes.length - 1 };
      } else {
        // Like the post
        await updateDoc(postRef, {
          likes: arrayUnion(userId),
          updatedAt: serverTimestamp()
        });
        return { success: true, liked: true, likesCount: likes.length + 1 };
      }
    } catch (error) {
      console.error('Toggle like error:', error);
      return { 
        success: false, 
        error: 'Failed to update like' 
      };
    }
  },

  // Add comment to a post
  addComment: async (postId, userId, content, userProfile) => {
    try {
      const postRef = doc(db, 'posts', postId);
      
      const comment = {
        id: Date.now().toString(), // Simple ID for comments
        userId,
        content: content.trim(),
        author: {
          uid: userProfile.uid,
          name: userProfile.name,
          avatar: userProfile.avatar
        },
        createdAt: new Date().toISOString()
      };
      
      await updateDoc(postRef, {
        comments: arrayUnion(comment),
        updatedAt: serverTimestamp()
      });
      
      return { success: true, comment };
    } catch (error) {
      console.error('Add comment error:', error);
      return { 
        success: false, 
        error: 'Failed to add comment' 
      };
    }
  },

  // Get posts by user ID
  getPostsByUserId: async (userId) => {
    try {
      const postsRef = collection(db, 'posts');
      const querySnapshot = await getDocs(postsRef);
      
      const userPosts = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.userId === userId) {
          userPosts.push({
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate() || new Date(),
            updatedAt: data.updatedAt?.toDate() || new Date()
          });
        }
      });
      
      // Sort by creation date (newest first)
      userPosts.sort((a, b) => b.createdAt - a.createdAt);
      
      return { success: true, posts: userPosts };
    } catch (error) {
      console.error('Get user posts error:', error);
      return { 
        success: false, 
        error: 'Failed to fetch user posts',
        posts: []
      };
    }
  }
};