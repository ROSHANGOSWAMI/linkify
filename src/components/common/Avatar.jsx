import React from 'react';
import { getInitials } from '../../utils/avatarUtils';

const Avatar = ({ user, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-16 w-16 text-lg',
    xl: 'h-24 w-24 text-2xl'
  };
  
  const baseClasses = `rounded-full flex items-center justify-center font-medium bg-gradient-to-br from-blue-500 to-blue-600 text-white ${sizes[size]} ${className}`;
  
  if (user?.avatar) {
    return (
      <div className="relative">
        <img 
          src={user.avatar} 
          alt={user.name}
          className={`${baseClasses} object-cover bg-slate-200`}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className={baseClasses} style={{ display: 'none' }}>
          {user?.name ? getInitials(user.name) : '?'}
        </div>
      </div>
    );
  }
  
  return (
    <div className={baseClasses}>
      {user?.name ? getInitials(user.name) : '?'}
    </div>
  );
};

export default Avatar;