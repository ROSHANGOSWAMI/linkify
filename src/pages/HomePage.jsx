import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { mockUsers } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import CreatePostCard from '../components/posts/CreatePostCard';
import PostFeed from '../components/posts/PostFeed';
import Avatar from '../components/common/Avatar';

const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [connectedUsers, setConnectedUsers] = useState(new Set());
  const { showSuccess } = useToast();
  const { user: currentUser } = useAuth();

  // Get suggested users (exclude current user)
  const suggestedUsers = mockUsers
    .filter(user => user.id !== (currentUser?.uid || currentUser?.id))
    .slice(0, 3);

  const handleConnect = (userId) => {
    const user = mockUsers.find(u => u.id === userId);
    setConnectedUsers(prev => new Set([...prev, userId]));
    showSuccess(`Successfully connected with ${user?.name || 'user'}!`);
  };
  
  return (
    <div className="min-h-screen bg-slate-50">
      <Header onMenuToggle={setSidebarOpen} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Sidebar isOpen={sidebarOpen} className="sticky top-24" />
          </div>
          
          {/* Main Content */}
          <div className="flex-1 max-w-2xl">
            <div className="space-y-6">
              <CreatePostCard />
              <PostFeed />
            </div>
          </div>
          
          {/* Right Sidebar */}
          <div className="hidden xl:block w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Suggested Connections */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800 mb-4">Suggested for you</h3>
                <div className="space-y-3">
                  {suggestedUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar user={user} size="md" />
                        <div>
                          <p className="font-medium text-slate-800">{user.name}</p>
                          <p className="text-sm text-slate-600">{user.bio?.slice(0, 30)}...</p>
                        </div>
                      </div>
                      {connectedUsers.has(user.id) ? (
                        <span className="text-green-600 text-sm font-medium">
                          Connected
                        </span>
                      ) : (
                        <button 
                          onClick={() => handleConnect(user.id)}
                          className="text-blue-600 text-sm font-medium hover:text-blue-700 transition-colors"
                        >
                          Connect
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Recent Activity */}
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800 mb-4">Recent Activity</h3>
                <div className="space-y-3 text-sm text-slate-600">
                  <p>• You liked 3 posts this week</p>
                  <p>• 5 people viewed your profile</p>
                  <p>• Your post received 12 likes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;