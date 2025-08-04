import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { postsService } from '../services/postsService';
import { useToast } from './ToastContext';

const PostsContext = createContext();

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  // Load posts when component mounts or user changes
  useEffect(() => {
    if (user) {
      loadPosts();
    }
  }, [user]);

  const loadPosts = async () => {
    setIsLoading(true);
    const result = await postsService.getAllPosts();
    if (result.success) {
      setPosts(result.posts);
    } else {
      showError('Failed to load posts');
    }
    setIsLoading(false);
  };

  const createPost = async (content) => {
    if (!user || !content.trim()) return { success: false, error: 'Invalid post data' };
    
    setIsLoading(true);
    
    const result = await postsService.createPost(user.uid || user.id, content, user);
    
    if (result.success) {
      setPosts(prevPosts => [result.post, ...prevPosts]);
      showSuccess('Post created successfully!');
      setIsLoading(false);
      return { success: true, post: result.post };
    } else {
      showError(result.error);
      setIsLoading(false);
      return result;
    }
  };

  const likePost = async (postId) => {
    if (!user) return;
    
    const result = await postsService.toggleLike(postId, user.uid || user.id);
    
    if (result.success) {
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                likes: post.likes || [],
                likesCount: result.likesCount
              }
            : post
        )
      );
      
      // Update the likes array in the post
      setPosts(prevPosts => 
        prevPosts.map(post => {
          if (post.id === postId) {
            const currentLikes = post.likes || [];
            const userId = user.uid || user.id;
            
            if (result.liked) {
              return { ...post, likes: [...currentLikes, userId] };
            } else {
              return { ...post, likes: currentLikes.filter(id => id !== userId) };
            }
          }
          return post;
        })
      );
    } else {
      showError(result.error);
    }
  };

  const addComment = async (postId, content) => {
    if (!user || !content.trim()) return { success: false, error: 'Invalid comment data' };
    
    const result = await postsService.addComment(postId, user.uid || user.id, content, user);
    
    if (result.success) {
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post.id === postId 
            ? { 
                ...post, 
                comments: [...(post.comments || []), result.comment]
              }
            : post
        )
      );
      showSuccess('Comment added successfully!');
      return { success: true, comment: result.comment };
    } else {
      showError(result.error);
      return result;
    }
  };

  const getPostsByUserId = async (userId) => {
    const result = await postsService.getPostsByUserId(userId);
    return result.success ? result.posts : [];
  };

  const getPostWithAuthor = (post) => {
    // Post already contains author information from Firebase
    return {
      ...post,
      author: post.author || {
        uid: post.userId,
        name: 'Unknown User',
        avatar: null
      }
    };
  };

  const getPostsWithAuthors = () => {
    return posts.map(post => getPostWithAuthor(post));
  };

  const refreshPosts = () => {
    loadPosts();
  };

  const value = {
    posts,
    isLoading,
    createPost,
    likePost,
    addComment,
    getPostsByUserId,
    getPostWithAuthor,
    getPostsWithAuthors,
    refreshPosts
  };

  return (
    <PostsContext.Provider value={value}>
      {children}
    </PostsContext.Provider>
  );
};