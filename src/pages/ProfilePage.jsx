import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';
import { mockUsers } from '../utils/mockData';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import ProfileHeader from '../components/profile/ProfileHeader';
import PostCard from '../components/posts/PostCard';

const ProfilePage = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const { getPostsByUserId, getPostWithAuthor } = usePosts();
  const [userPosts, setUserPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Determine which user profile to show
  const profileUser = userId 
    ? mockUsers.find(u => u.id === userId) // In a real app, this would fetch from Firestore
    : currentUser;
    
  const isOwnProfile = !userId || userId === (currentUser?.uid || currentUser?.id);
  
  // Load user posts
  useEffect(() => {
    const loadUserPosts = async () => {
      if (profileUser) {
        setIsLoading(true);
        const posts = await getPostsByUserId(profileUser.uid || profileUser.id || '');
        setUserPosts(posts);
        setIsLoading(false);
      }
    };
    
    loadUserPosts();
  }, [profileUser, getPostsByUserId]);
  
  const postsWithAuthor = userPosts.map(post => getPostWithAuthor(post));
  
  if (!profileUser) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-800">User not found</h1>
            <p className="text-slate-600 mt-2">The profile you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-8">
          {/* Sidebar */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <Sidebar className="sticky top-24" />
          </div>
          
          {/* Main Content */}
          <div className="flex-1 max-w-4xl">
            <div className="space-y-6">
              <ProfileHeader user={profileUser} isOwnProfile={isOwnProfile} />
              
              {/* Posts Section */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="p-6 border-b border-slate-200">
                  <h2 className="text-lg font-semibold text-slate-800">
                    {isOwnProfile ? 'Your Posts' : `${profileUser.name}'s Posts`}
                  </h2>
                </div>
                
                <div className="divide-y divide-slate-200">
                  {isLoading ? (
                    <div className="p-12 text-center">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      <p className="text-slate-600 mt-2">Loading posts...</p>
                    </div>
                  ) : postsWithAuthor.length > 0 ? (
                    postsWithAuthor.map((post) => (
                      <div key={post.id} className="p-6">
                        <PostCard post={post} author={post.author} />
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center">
                      <p className="text-slate-600">
                        {isOwnProfile 
                          ? "You haven't posted anything yet. Share your first post!" 
                          : "This user hasn't posted anything yet."
                        }
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;