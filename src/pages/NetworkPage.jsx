import React, { useState } from 'react';
import { Search, UserPlus, MessageCircle, MoreHorizontal } from 'lucide-react';
import { mockUsers } from '../utils/mockData';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const NetworkPage = () => {
  const { user: currentUser } = useAuth();
  const { showSuccess, showInfo } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [connectedUsers, setConnectedUsers] = useState(new Set());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filter out current user and apply search
  const availableUsers = mockUsers.filter(user => 
    user.id !== currentUser?.id && 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleConnect = (userId) => {
    const user = mockUsers.find(u => u.id === userId);
    setConnectedUsers(prev => new Set([...prev, userId]));
    showSuccess(`Successfully connected with ${user?.name || 'user'}!`);
  };

  const handleMessage = (userId) => {
    const user = mockUsers.find(u => u.id === userId);
    showInfo(`Messaging feature coming soon! You wanted to message ${user?.name || 'user'}.`);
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
          <div className="flex-1 max-w-4xl">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800">My Network</h1>
                  <p className="text-slate-600">Discover and connect with professionals</p>
                </div>
                
                {/* Search */}
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search professionals..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Network Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card className="p-6 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">247</div>
                  <div className="text-sm text-slate-600">Connections</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">12</div>
                  <div className="text-sm text-slate-600">New This Week</div>
                </Card>
                <Card className="p-6 text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">1.2k</div>
                  <div className="text-sm text-slate-600">Profile Views</div>
                </Card>
              </div>

              {/* People You May Know */}
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-slate-800 mb-6">People You May Know</h2>
                
                {availableUsers.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-slate-600">No professionals found matching your search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {availableUsers.map((user) => (
                      <div key={user.id} className="border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <Avatar user={user} size="lg" />
                            <div>
                              <h3 className="font-semibold text-slate-800">{user.name}</h3>
                              <p className="text-sm text-slate-600">{user.email}</p>
                            </div>
                          </div>
                          
                          <button className="p-1 rounded-full hover:bg-slate-100 transition-colors">
                            <MoreHorizontal size={16} className="text-slate-500" />
                          </button>
                        </div>
                        
                        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{user.bio}</p>
                        
                        <div className="flex space-x-2">
                          {connectedUsers.has(user.id) ? (
                            <Button variant="secondary" size="sm" disabled className="flex-1">
                              <UserPlus size={16} className="mr-2" />
                              Connected
                            </Button>
                          ) : (
                            <Button 
                              size="sm" 
                              className="flex-1"
                              onClick={() => handleConnect(user.id)}
                            >
                              <UserPlus size={16} className="mr-2" />
                              Connect
                            </Button>
                          )}
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleMessage(user.id)}
                          >
                            <MessageCircle size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkPage;