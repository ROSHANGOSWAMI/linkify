// Mock data for the application
export const mockUsers = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    bio: 'Senior Product Manager at TechCorp. Passionate about building user-centered products that make a difference.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    joinDate: '2023-01-15',
    isCurrentUser: true
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    bio: 'Full Stack Developer with 8+ years experience. Love creating scalable web applications.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    joinDate: '2022-11-20'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    bio: 'UX Designer focused on creating beautiful and intuitive user experiences.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    joinDate: '2023-03-10'
  },
  {
    id: '4',
    name: 'David Thompson',
    email: 'david.thompson@email.com',
    bio: 'Marketing Director helping brands tell their stories in the digital age.',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    joinDate: '2022-08-05'
  },
  {
    id: '5',
    name: 'Lisa Park',
    email: 'lisa.park@email.com',
    bio: 'Data Scientist passionate about turning data into actionable insights.',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    joinDate: '2023-02-28'
  }
];

export const mockPosts = [
  {
    id: '1',
    userId: '2',
    content: 'Just launched our new React component library! It\'s been months of hard work, but seeing developers use it to build amazing products makes it all worth it. Open source is truly powerful. 🚀',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    likes: 24,
    comments: 8
  },
  {
    id: '2',
    userId: '3',
    content: 'Excited to share my thoughts on the future of UX design. We\'re moving towards more personalized, accessible, and ethical design practices. The human-centered approach is more important than ever.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    likes: 31,
    comments: 12
  },
  {
    id: '3',
    userId: '1',
    content: 'Product management lesson of the day: Listen to your users, but don\'t just build everything they ask for. The key is understanding the problem behind the request. Sometimes the solution is completely different from what was initially requested.',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    likes: 47,
    comments: 15
  },
  {
    id: '4',
    userId: '4',
    content: 'Marketing in 2025: It\'s not about pushing your message anymore. It\'s about creating valuable content that genuinely helps your audience. Authenticity and value-first approach win every time.',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    likes: 38,
    comments: 9
  },
  {
    id: '5',
    userId: '5',
    content: 'Data visualization tip: A good chart tells a story, but a great chart compels action. Always ask yourself - what decision should someone make after seeing this data?',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    likes: 29,
    comments: 6
  },
  {
    id: '6',
    userId: '2',
    content: 'Code review culture matters more than you think. It\'s not about finding bugs (though that\'s important). It\'s about knowledge sharing, maintaining standards, and building better software together.',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    likes: 52,
    comments: 18
  },
  {
    id: '7',
    userId: '3',
    content: 'Working on a new design system and loving every minute of it. There\'s something beautiful about creating consistent, scalable design patterns that will help teams ship better products faster.',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    likes: 33,
    comments: 11
  },
  {
    id: '8',
    userId: '1',
    content: 'Remote team management insight: Regular 1:1s are even more critical when your team is distributed. It\'s not just about work updates - it\'s about connection, support, and growth.',
    timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    likes: 41,
    comments: 14
  }
];

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2);
};