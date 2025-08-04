// Utility functions for generating default avatars

// Generate a default avatar URL using DiceBear API
export const generateDefaultAvatar = (name, email) => {
  // Use the user's name or email as seed for consistent avatar
  const seed = name || email || 'default';
  
  // Clean the seed to make it URL-safe
  const cleanSeed = encodeURIComponent(seed.toLowerCase().replace(/\s+/g, ''));
  
  // Using DiceBear's "avataaars" style for professional-looking avatars
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanSeed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
};

// Alternative: Generate avatar using UI Avatars
export const generateUIAvatar = (name, email) => {
  const displayName = name || email?.split('@')[0] || 'User';
  const initials = displayName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2);
  
  // Generate a consistent background color based on the name
  const colors = ['3B82F6', '8B5CF6', 'EF4444', '10B981', 'F59E0B', '6366F1', 'EC4899', '14B8A6'];
  const colorIndex = (name || email || '').length % colors.length;
  const backgroundColor = colors[colorIndex];
  
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${backgroundColor}&color=fff&size=200&font-size=0.6&bold=true`;
};

// Get initials from name for fallback
export const getInitials = (name) => {
  if (!name) return '?';
  
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2);
};