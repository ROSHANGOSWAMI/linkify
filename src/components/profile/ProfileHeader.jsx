import React, { useState } from 'react';
import { Edit3, MapPin, Calendar, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { formatRelativeTime } from '../../utils/helpers';
import Avatar from '../common/Avatar';
import Button from '../common/Button';
import Card from '../common/Card';

const ProfileHeader = ({ user: profileUser, isOwnProfile = false }) => {
  const { user: currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: profileUser?.name || '',
    bio: profileUser?.bio || ''
  });
  
  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: profileUser?.name || '',
      bio: profileUser?.bio || ''
    });
  };
  
  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: profileUser?.name || '',
      bio: profileUser?.bio || ''
    });
  };
  
  const displayUser = profileUser || currentUser;
  
  return (
    <Card className="overflow-hidden">
      {/* Cover Photo */}
      <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600"></div>
      
      {/* Profile Content */}
      <div className="px-6 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-6">
          {/* Avatar */}
          <div className="-mt-16 mb-4 sm:mb-0">
            <Avatar user={displayUser} size="xl" className="border-4 border-white shadow-lg" />
          </div>
          
          {/* User Info */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    rows={3}
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" onClick={handleSave}>
                    Save
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-slate-800">{displayUser?.name}</h1>
                  {isOwnProfile && (
                    <Button variant="outline" size="sm" onClick={handleEdit}>
                      <Edit3 size={16} className="mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
                
                <p className="text-slate-600 mt-2 leading-relaxed">{displayUser?.bio}</p>
                
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-slate-600">
                  <div className="flex items-center">
                    <Mail size={16} className="mr-1" />
                    {displayUser?.email}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    Joined {formatRelativeTime(displayUser?.joinDate)}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Stats */}
        {!isEditing && (
          <div className="flex items-center space-x-8 mt-6 pt-6 border-t border-slate-200">
            <div className="text-center">
              <div className="text-xl font-bold text-slate-800">12</div>
              <div className="text-sm text-slate-600">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-slate-800">247</div>
              <div className="text-sm text-slate-600">Connections</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-slate-800">1.2k</div>
              <div className="text-sm text-slate-600">Profile views</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProfileHeader;