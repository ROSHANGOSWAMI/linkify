import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image, Video, Calendar, MoreHorizontal, Smile } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostsContext';
import Avatar from '../common/Avatar';
import Card from '../common/Card';
import Button from '../common/Button';

const CreatePostCard = () => {
  const { user } = useAuth();
  const { createPost, isLoading } = usePosts();
  const [showQuickPost, setShowQuickPost] = useState(false);
  const [quickPostContent, setQuickPostContent] = useState('');

  const handleQuickPost = async () => {
    if (!quickPostContent.trim()) return;
    
    const result = await createPost(quickPostContent);
    if (result.success) {
      setQuickPostContent('');
      setShowQuickPost(false);
    }
  };
  
  return (
    <Card className="p-6">
      <div className="flex items-start space-x-3">
        <Avatar user={user} size="md" />
        <div className="flex-1">
          {showQuickPost ? (
            <div className="space-y-4">
              <textarea
                value={quickPostContent}
                onChange={(e) => setQuickPostContent(e.target.value)}
                placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}?`}
                className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                maxLength={500}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                    <Smile size={16} className="text-slate-500" />
                  </button>
                  <span className="text-sm text-slate-500">
                    {500 - quickPostContent.length} characters remaining
                  </span>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setShowQuickPost(false);
                      setQuickPostContent('');
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={handleQuickPost}
                    disabled={!quickPostContent.trim() || isLoading}
                    isLoading={isLoading}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
              <p 
                className="text-slate-600"
                onClick={() => setShowQuickPost(true)}
              >
                What's on your mind, {user?.name?.split(' ')[0]}?
              </p>
            </div>
          )}
          
          {!showQuickPost && (
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-slate-600">
                  <Image size={16} />
                  <span className="hidden sm:inline">Photo</span>
                </Button>
                
                <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-slate-600">
                  <Video size={16} />
                  <span className="hidden sm:inline">Video</span>
                </Button>
                
                <Button variant="ghost" size="sm" className="flex items-center space-x-2 text-slate-600">
                  <Calendar size={16} />
                  <span className="hidden sm:inline">Event</span>
                </Button>
                
                <Button variant="ghost" size="sm" className="text-slate-600">
                  <MoreHorizontal size={16} />
                </Button>
              </div>
              
              <Link to="/create-post">
                <Button size="sm">Write Article</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CreatePostCard;