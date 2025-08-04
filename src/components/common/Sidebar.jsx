import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, PlusSquare, Users, Bookmark, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Avatar from './Avatar';
import Card from './Card';

const Sidebar = ({ isOpen, className = '' }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [stats, setStats] = useState({
    posts: 12,
    connections: 247,
    views: 1200
  });
  
  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Create Post', href: '/create-post', icon: PlusSquare },
    { name: 'Network', href: '/network', icon: Users },
    { name: 'Saved', href: '/saved', icon: Bookmark },
    { name: 'Settings', href: '/settings', icon: Settings }
  ];
  
  const isActive = (href) => {
    return location.pathname === href;
  };
  
  return (
    <aside className={`${className} ${isOpen ? 'block' : 'hidden md:block'}`}>
      <div className="space-y-6">
        {/* User Card */}
        <Card className="p-6">
          <div className="text-center">
            <Avatar user={user} size="lg" className="mx-auto mb-4" />
            <h3 className="font-semibold text-slate-800">{user?.name}</h3>
            <p className="text-sm text-slate-600 mt-1">{user?.email}</p>
            {user?.bio && (
              <p className="text-sm text-slate-600 mt-2 line-clamp-2">{user.bio}</p>
            )}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Posts</span>
              <span className="font-medium text-slate-800">{stats.posts}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-slate-600">Connections</span>
              <span className="font-medium text-slate-800">{stats.connections}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-slate-600">Profile views</span>
              <span className="font-medium text-slate-800">{stats.views}</span>
            </div>
          </div>
        </Card>
        
        {/* Navigation */}
        <Card className="p-2">
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={18} className={`mr-3 ${active ? 'text-blue-600' : 'text-slate-500'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </Card>
        
        {/* Trending Topics */}
        <Card className="p-4">
          <h4 className="font-semibold text-slate-800 mb-3">Trending Topics</h4>
          <div className="space-y-3">
            {[
              { tag: '#React', posts: 1234 },
              { tag: '#WebDevelopment', posts: 856 },
              { tag: '#ProductManagement', posts: 743 },
              { tag: '#AI', posts: 621 },
              { tag: '#RemoteWork', posts: 445 }
            ].map((topic, index) => (
              <div key={index} className="text-sm cursor-pointer hover:bg-slate-50 p-2 rounded transition-colors">
                <p className="font-medium text-slate-800">{topic.tag}</p>
                <p className="text-slate-600">{topic.posts.toLocaleString()} posts</p>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Quick Actions */}
        <Card className="p-4">
          <h4 className="font-semibold text-slate-800 mb-3">Quick Actions</h4>
          <div className="space-y-2">
            <Link 
              to="/create-post" 
              className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Write an article
            </Link>
            <Link 
              to="/network" 
              className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Find connections
            </Link>
            <button className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
              Share an update
            </button>
            <button className="block w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
              View analytics
            </button>
          </div>
        </Card>
        
        {/* Recent Activity */}
        <Card className="p-4">
          <h4 className="font-semibold text-slate-800 mb-3">Recent Activity</h4>
          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>You liked 3 posts this week</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>5 people viewed your profile</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Your post received 12 likes</span>
            </div>
          </div>
        </Card>
      </div>
    </aside>
  );
};

export default Sidebar;