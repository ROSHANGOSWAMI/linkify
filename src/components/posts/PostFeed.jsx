import React from 'react';
import { usePosts } from '../../context/PostsContext';
import PostCard from './PostCard';
import LoadingSpinner from '../common/LoadingSpinner';

const PostFeed = () => {
  const { getPostsWithAuthors, isLoading } = usePosts();
  const posts = getPostsWithAuthors();
  
  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 text-lg">No posts yet. Be the first to share something!</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard 
          key={post.id} 
          post={post} 
          author={post.author} 
        />
      ))}
    </div>
  );
};

export default PostFeed;