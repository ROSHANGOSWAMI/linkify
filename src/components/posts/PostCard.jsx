import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share, MoreHorizontal, Bookmark, Send } from 'lucide-react';
import { formatRelativeTime } from '../../utils/helpers';
import { usePosts } from '../../context/PostsContext';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';
import Card from '../common/Card';
import Button from '../common/Button';

const PostCard = ({ post, author }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const { likePost, addComment } = usePosts();
  const { user } = useAuth();

  // Check if current user has liked this post
  useEffect(() => {
    if (user && post.likes) {
      setIsLiked(post.likes.includes(user.uid || user.id));
    }
  }, [user, post.likes]);
  
  const handleLike = async () => {
    await likePost(post.id);
  };
  
  const handleSave = () => {
    setIsSaved(!isSaved);
    // In a real app, this would save/unsave the post
  };
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Post by ${author.name}`,
          text: post.content,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    const result = await addComment(post.id, commentText);
    
    if (result.success) {
      setCommentText('');
    }
    setIsSubmittingComment(false);
  };

  const toggleComments = () => {
    setShowComments(!showComments);
  };
  
  return (
    <Card className="p-6 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Avatar user={author} size="md" />
          <div>
            <h4 className="font-semibold text-slate-800">{author.name}</h4>
            <p className="text-sm text-slate-600">{formatRelativeTime(post.createdAt || post.timestamp)}</p>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded-full hover:bg-slate-100 transition-colors"
          >
            <MoreHorizontal size={16} className="text-slate-500" />
          </button>
          
          {showMenu && (
            <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-slate-200 py-1 z-10">
              <button 
                onClick={handleSave}
                className="w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
              >
                {isSaved ? 'Unsave Post' : 'Save Post'}
              </button>
              <button className="w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
                Copy Link
              </button>
              <button className="w-full px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50">
                Report
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="mb-4">
        <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>
      
      {/* Engagement Stats */}
      <div className="flex items-center justify-between text-sm text-slate-600 mb-4 pb-4 border-b border-slate-100">
        <span>{(post.likes?.length || 0)} likes</span>
        <span>{(post.comments?.length || 0)} comments</span>
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`flex items-center space-x-2 ${isLiked ? 'text-red-600' : 'text-slate-600'}`}
          >
            <Heart size={16} className={isLiked ? 'fill-current' : ''} />
            <span>Like</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={toggleComments}
            className="flex items-center space-x-2 text-slate-600"
          >
            <MessageCircle size={16} />
            <span>Comment</span>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="flex items-center space-x-2 text-slate-600"
          >
            <Share size={16} />
            <span>Share</span>
          </Button>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSave}
          className={`flex items-center space-x-2 ${isSaved ? 'text-blue-600' : 'text-slate-600'}`}
        >
          <Bookmark size={16} className={isSaved ? 'fill-current' : ''} />
        </Button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-4">
            <div className="flex space-x-3">
              <Avatar user={user} size="sm" />
              <div className="flex-1">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    disabled={isSubmittingComment}
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!commentText.trim() || isSubmittingComment}
                    className="px-3"
                  >
                    <Send size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {post.comments?.map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <Avatar user={comment.author} size="sm" />
                <div className="flex-1">
                  <div className="bg-slate-50 rounded-lg px-3 py-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm text-slate-800">
                        {comment.author?.name || 'Unknown User'}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatRelativeTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {(!post.comments || post.comments.length === 0) && (
              <p className="text-sm text-slate-500 text-center py-4">
                No comments yet. Be the first to comment!
              </p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
};

export default PostCard;