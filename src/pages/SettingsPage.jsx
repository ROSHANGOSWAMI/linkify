import React, { useState } from 'react';
import { User, Bell, Shield, Eye, Globe, Smartphone, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    // Profile settings
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    
    // Privacy settings
    profileVisibility: 'public',
    showEmail: false,
    showActivity: true,
    
    // Notification settings
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: true,
    connectionRequests: true,
    postLikes: true,
    comments: true,
    
    // Security settings
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: '24h'
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveProfile = () => {
    updateProfile({
      name: settings.name,
      bio: settings.bio
    });
    // In a real app, you'd also save other settings to the backend
    alert('Settings saved successfully!');
  };

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-6">
        <Avatar user={user} size="xl" />
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Profile Photo</h3>
          <p className="text-sm text-slate-600 mb-3">Update your profile picture</p>
          <div className="flex space-x-2">
            <Button size="sm">Upload New</Button>
            <Button variant="outline" size="sm">Remove</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
          <input
            type="text"
            value={settings.name}
            onChange={(e) => handleSettingChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
          <input
            type="email"
            value={settings.email}
            onChange={(e) => handleSettingChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Bio</label>
        <textarea
          rows={4}
          value={settings.bio}
          onChange={(e) => handleSettingChange('bio', e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Tell us about yourself..."
        />
      </div>

      <Button onClick={handleSaveProfile}>Save Changes</Button>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Profile Visibility</h3>
        <div className="space-y-3">
          {[
            { value: 'public', label: 'Public', desc: 'Anyone can see your profile' },
            { value: 'connections', label: 'Connections Only', desc: 'Only your connections can see your profile' },
            { value: 'private', label: 'Private', desc: 'Only you can see your profile' }
          ].map((option) => (
            <label key={option.value} className="flex items-start space-x-3 cursor-pointer">
              <input
                type="radio"
                name="profileVisibility"
                value={option.value}
                checked={settings.profileVisibility === option.value}
                onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <div className="font-medium text-slate-800">{option.label}</div>
                <div className="text-sm text-slate-600">{option.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-800">Information Visibility</h3>
        
        <label className="flex items-center justify-between">
          <div>
            <div className="font-medium text-slate-800">Show Email Address</div>
            <div className="text-sm text-slate-600">Allow others to see your email</div>
          </div>
          <input
            type="checkbox"
            checked={settings.showEmail}
            onChange={(e) => handleSettingChange('showEmail', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
          />
        </label>

        <label className="flex items-center justify-between">
          <div>
            <div className="font-medium text-slate-800">Show Activity Status</div>
            <div className="text-sm text-slate-600">Let others see when you're active</div>
          </div>
          <input
            type="checkbox"
            checked={settings.showActivity}
            onChange={(e) => handleSettingChange('showActivity', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
          />
        </label>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Email Notifications</h3>
        <div className="space-y-4">
          {[
            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive notifications via email' },
            { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Get a summary of weekly activity' },
            { key: 'connectionRequests', label: 'Connection Requests', desc: 'Notify when someone wants to connect' }
          ].map((setting) => (
            <label key={setting.key} className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">{setting.label}</div>
                <div className="text-sm text-slate-600">{setting.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={settings[setting.key]}
                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
              />
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Push Notifications</h3>
        <div className="space-y-4">
          {[
            { key: 'pushNotifications', label: 'Push Notifications', desc: 'Receive push notifications on your device' },
            { key: 'postLikes', label: 'Post Likes', desc: 'Notify when someone likes your post' },
            { key: 'comments', label: 'Comments', desc: 'Notify when someone comments on your post' }
          ].map((setting) => (
            <label key={setting.key} className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800">{setting.label}</div>
                <div className="text-sm text-slate-600">{setting.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={settings[setting.key]}
                onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Authentication</h3>
        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-800">Two-Factor Authentication</div>
              <div className="text-sm text-slate-600">Add an extra layer of security to your account</div>
            </div>
            <input
              type="checkbox"
              checked={settings.twoFactorAuth}
              onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
            />
          </label>

          <label className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-800">Login Alerts</div>
              <div className="text-sm text-slate-600">Get notified of new login attempts</div>
            </div>
            <input
              type="checkbox"
              checked={settings.loginAlerts}
              onChange={(e) => handleSettingChange('loginAlerts', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 rounded"
            />
          </label>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Session Management</h3>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Session Timeout</label>
          <select
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1h">1 Hour</option>
            <option value="8h">8 Hours</option>
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <Button variant="outline" className="w-full">Change Password</Button>
        <Button variant="outline" className="w-full">Download My Data</Button>
        <Button variant="danger" className="w-full">Delete Account</Button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileSettings();
      case 'privacy':
        return renderPrivacySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'security':
        return renderSecuritySettings();
      default:
        return renderProfileSettings();
    }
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
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
                <p className="text-slate-600">Manage your account preferences and privacy settings</p>
              </div>

              <div className="flex flex-col lg:flex-row gap-6">
                {/* Settings Navigation */}
                <div className="lg:w-64 flex-shrink-0">
                  <Card className="p-2">
                    <nav className="space-y-1">
                      {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                              activeTab === tab.id
                                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <Icon size={18} className={`mr-3 ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-500'}`} />
                            {tab.label}
                          </button>
                        );
                      })}
                    </nav>
                  </Card>
                </div>

                {/* Settings Content */}
                <div className="flex-1">
                  <Card className="p-6">
                    {renderTabContent()}
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;