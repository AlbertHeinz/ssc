import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const NotFoundPage: React.FC = () => {
  return (
    <Card className="text-center">
      <h1 className="text-6xl font-bold text-gray-400 mb-6">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
      <p className="text-gray-600 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <Button>Go to Home</Button>
      </Link>
    </Card>
  );
};

export default NotFoundPage;