import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image, Video, Hash } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';
import Header from '../components/common/Header';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const CreatePostPage = () => {
  const [content, setContent] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const { user } = useAuth();
  const { createPost, isLoading } = usePosts();
  const navigate = useNavigate();
  
  const maxLength = 1000;
  const remainingChars = maxLength - content.length;
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) return;
    
    const result = await createPost(content);
    
    if (result.success) {
      navigate('/');
    }
  };
  
  const handleBack = () => {
    navigate(-1);
  };
  
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-800"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </Button>
        </div>
        
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Create a post</h1>
            <div className="flex space-x-2">
              <Button
                variant={isPreview ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setIsPreview(false)}
              >
                Write
              </Button>
              <Button
                variant={isPreview ? 'ghost' : 'secondary'}
                size="sm"
                onClick={() => setIsPreview(true)}
                disabled={!content.trim()}
              >
                Preview
              </Button>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="flex items-start space-x-4 mb-6">
              <Avatar user={user} size="md" />
              <div className="flex-1">
                <p className="font-medium text-slate-800">{user?.name}</p>
                <p className="text-sm text-slate-600">Posting to your network</p>
              </div>
            </div>
            
            {isPreview ? (
              <div className="mb-6">
                <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                  <h3 className="font-medium text-slate-800 mb-3">Preview</h3>
                  <div className="bg-white rounded-lg p-4 border border-slate-200">
                    <div className="flex items-start space-x-3 mb-4">
                      <Avatar user={user} size="md" />
                      <div>
                        <p className="font-medium text-slate-800">{user?.name}</p>
                        <p className="text-sm text-slate-600">now</p>
                      </div>
                    </div>
                    <p className="text-slate-800 whitespace-pre-wrap">{content}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-6">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What do you want to talk about?"
                  className="w-full h-40 p-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  maxLength={maxLength}
                />
                <div className="flex justify-between items-center mt-2">
                  <div className="flex items-center space-x-4 text-slate-600">
                    <button
                      type="button"
                      className="flex items-center space-x-1 hover:text-slate-800 transition-colors"
                    >
                      <Image size={16} />
                      <span className="text-sm">Photo</span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center space-x-1 hover:text-slate-800 transition-colors"
                    >
                      <Video size={16} />
                      <span className="text-sm">Video</span>
                    </button>
                    <button
                      type="button"
                      className="flex items-center space-x-1 hover:text-slate-800 transition-colors"
                    >
                      <Hash size={16} />
                      <span className="text-sm">Hashtag</span>
                    </button>
                  </div>
                  <span
                    className={`text-sm ${
                      remainingChars < 50
                        ? remainingChars < 0
                          ? 'text-red-600'
                          : 'text-orange-600'
                        : 'text-slate-500'
                    }`}
                  >
                    {remainingChars}
                  </span>
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Your post will be visible to your network
              </div>
              <div className="flex space-x-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleBack}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!content.trim() || remainingChars < 0 || isLoading}
                  isLoading={isLoading}
                >
                  {isLoading ? 'Posting...' : 'Post'}
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default CreatePostPage;