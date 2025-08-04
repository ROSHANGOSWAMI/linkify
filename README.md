# 🚀 Linkify - Professional Networking Platform

A modern, full-featured professional networking platform built with React, Firebase, and Tailwind CSS. Connect with professionals, share insights, and grow your career.

![Linkify](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Firebase](https://img.shields.io/badge/Firebase-Latest-orange)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4.1-cyan)

## ✨ Features

### 🔐 **Authentication System**
- **Email/Password Registration & Login**
- **Google Sign-In Integration**
- **Persistent Authentication State**
- **Secure Firebase Authentication**
- **Password Reset Functionality**

### 👤 **User Profiles**
- **Automatic Profile Creation**
- **Default Avatar Generation** (DiceBear API)
- **Profile Editing & Updates**
- **Professional Bio & Information**
- **User Profile Views**

### 📝 **Posts & Content**
- **Create & Share Posts** (500 character limit)
- **Real-time Post Updates**
- **Rich Text Content Support**
- **Post Timestamps & Author Attribution**
- **Firebase Firestore Storage**

### 💖 **Social Interactions**
- **Like System** (One like per user)
- **Comment System** with real-time updates
- **Share Posts** (Native Web Share API)
- **Save Posts** for later viewing
- **User Engagement Analytics**

### 🌐 **Networking Features**
- **Professional Network Discovery**
- **Connect with Other Users**
- **Suggested Connections**
- **Network Statistics**
- **User Search & Discovery**

### 🎨 **Modern UI/UX**
- **Responsive Design** (Mobile-first)
- **Dark/Light Theme Support**
- **Toast Notifications**
- **Loading States & Animations**
- **Professional Design System**

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - Modern React with Hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **React Router DOM** - Client-side routing

### **Backend & Services**
- **Firebase Authentication** - User management
- **Cloud Firestore** - NoSQL database
- **Firebase Hosting** - Static site hosting
- **Firebase Analytics** - User analytics

### **Development Tools**
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+ and npm
- Firebase account and project

### **Installation**

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd linkify
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your Firebase configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id_here
```

4. **Start development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:5173`

## 🔧 Firebase Setup

### **1. Create Firebase Project**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Authentication and Firestore

### **2. Configure Authentication**
1. Go to Authentication > Sign-in method
2. Enable **Email/Password** and **Google** providers
3. Add authorized domains (localhost, your production domain)

### **3. Set up Firestore Database**
1. Create Firestore database in production mode
2. Apply the security rules from `firestore.rules`

### **4. Security Rules**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null;
    }
    
    // Posts rules
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow update: if request.auth != null && (
        request.auth.uid == resource.data.userId || 
        request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likes', 'comments', 'updatedAt'])
      );
      allow delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

## 📁 Project Structure

```
linkify/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── auth/           # Authentication components
│   │   ├── common/         # Shared components
│   │   ├── posts/          # Post-related components
│   │   └── profile/        # Profile components
│   ├── context/            # React Context providers
│   ├── pages/              # Page components
│   ├── services/           # Firebase services
│   ├── utils/              # Utility functions
│   └── config/             # Configuration files
├── public/                 # Static assets
├── dist/                   # Production build
└── firestore.rules         # Firestore security rules
```

## 🎯 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Firebase
firebase login       # Login to Firebase
firebase init        # Initialize Firebase
firebase deploy      # Deploy to Firebase Hosting
```

## 🌐 Deployment

### **Option 1: Firebase Hosting (Recommended)**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login and initialize
firebase login
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### **Option 2: Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
npm run build
vercel --prod
```

### **Option 3: Netlify**
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [vercel.com](https://vercel.com)

## 🔒 Security Features

- **Firebase Authentication** - Industry-standard security
- **Firestore Security Rules** - Database-level access control
- **Input Validation** - Client and server-side validation
- **XSS Protection** - Sanitized user inputs
- **HTTPS Only** - Secure data transmission

## 📱 Responsive Design

- **Mobile-First Approach**
- **Tablet & Desktop Optimized**
- **Touch-Friendly Interface**
- **Progressive Web App Ready**

## 🎨 Design System

- **Consistent Color Palette**
- **Typography Scale**
- **Component Library**
- **Accessibility Compliant**
- **Professional Aesthetics**

## 🚀 Performance

- **Code Splitting** - Optimized bundle sizes
- **Lazy Loading** - Components loaded on demand
- **Image Optimization** - Responsive images
- **Caching Strategy** - Firebase caching
- **Lighthouse Score** - 90+ performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Firebase** - Backend infrastructure
- **React Team** - Amazing frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide** - Beautiful icon library
- **DiceBear** - Avatar generation API

## 📞 Support

For support, email support@linkify.com or join our Slack channel.

## 🔗 Links

- **Live Demo**: [https://linkify-demo.web.app](https://linkify-demo.web.app)
- **Documentation**: [https://docs.linkify.com](https://docs.linkify.com)
- **API Reference**: [https://api.linkify.com](https://api.linkify.com)

---

**Built with ❤️ by the Linkify Team**

*Connecting professionals worldwide, one link at a time.*