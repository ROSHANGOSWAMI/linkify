import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="mb-6">
          <div className="mx-auto h-16 w-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-white font-bold text-2xl">404</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Page not found</h1>
          <p className="text-slate-600">
            Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
          </p>
        </div>
        
        <div className="space-y-3">
          <Link to="/" className="block">
            <Button className="w-full">
              <Home size={16} className="mr-2" />
              Go to Home
            </Button>
          </Link>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={16} className="mr-2" />
            Go Back
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotFoundPage;