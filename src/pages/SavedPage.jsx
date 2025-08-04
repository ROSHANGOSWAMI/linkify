import React, { useState } from 'react';
import { Bookmark, Search, Filter, Calendar, User } from 'lucide-react';
import { mockPosts, mockUsers } from '../utils/mockData';
import { formatRelativeTime } from '../utils/helpers';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import PostCard from '../components/posts/PostCard';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const SavedPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all'); // all, recent, popular

  // Mock saved posts (in real app, this would come from user's saved posts)
  const savedPostIds = ['1', '3', '5', '7'];
  const savedPosts = mockPosts
    .filter(post => savedPostIds.includes(post.id))
    .map(post => ({
      ...post,
      author: mockUsers.find(user => user.id === post.userId)
    }))
    .filter(post => 
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const filteredPosts = savedPosts.sort((a, b) => {
    switch (filterBy) {
      case 'recent':
        return new Date(b.timestamp) - new Date(a.timestamp);
      case 'popular':
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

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
          <div className="flex-1 max-w-4xl">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Bookmark className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-800">Saved Posts</h1>
                    <p className="text-slate-600">{savedPosts.length} saved items</p>
                  </div>
                </div>
              </div>

              {/* Search and Filter */}
              <Card className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Search */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      type="text"
                      placeholder="Search saved posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  {/* Filter */}
                  <div className="flex items-center space-x-2">
                    <Filter size={16} className="text-slate-500" />
                    <select
                      value={filterBy}
                      onChange={(e) => setFilterBy(e.target.value)}
                      className="border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Posts</option>
                      <option value="recent">Most Recent</option>
                      <option value="popular">Most Popular</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Saved Posts */}
              {filteredPosts.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bookmark className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    {searchTerm ? 'No matching saved posts' : 'No saved posts yet'}
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {searchTerm 
                      ? 'Try adjusting your search terms or filters.'
                      : 'Start saving posts that interest you to build your personal collection.'
                    }
                  </p>
                  {!searchTerm && (
                    <Button onClick={() => window.history.back()}>
                      Explore Posts
                    </Button>
                  )}
                </Card>
              ) : (
                <div className="space-y-6">
                  {filteredPosts.map((post) => (
                    <div key={post.id} className="relative">
                      <PostCard post={post} author={post.author} />
                      
                      {/* Saved indicator */}
                      <div className="absolute top-4 right-4 bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                        <Bookmark size={12} className="fill-current" />
                        <span>Saved</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Stats */}
              {filteredPosts.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Your Saved Content</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600 mb-1">{savedPosts.length}</div>
                      <div className="text-sm text-slate-600">Total Saved</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {new Set(savedPosts.map(p => p.author.id)).size}
                      </div>
                      <div className="text-sm text-slate-600">Authors</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {Math.round(savedPosts.reduce((acc, post) => acc + post.likes, 0) / savedPosts.length)}
                      </div>
                      <div className="text-sm text-slate-600">Avg. Likes</div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedPage;