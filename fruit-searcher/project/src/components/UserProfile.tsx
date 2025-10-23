import React, { useState } from 'react';
import { User, LogOut, Settings, Heart, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ isOpen, onClose }) => {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      onClose();
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      />
      
      {/* Profile Menu */}
      <div className="fixed top-20 right-4 bg-white rounded-xl shadow-xl z-50 min-w-64 border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-full">
              <User className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {user.email?.split('@')[0] || 'User'}
              </h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
        </div>
        
        <div className="p-2">
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <Settings className="h-5 w-5 text-gray-500" />
            <span className="text-gray-900">Account Settings</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <Heart className="h-5 w-5 text-red-500" />
            <span className="text-gray-900">My Favorites</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
            <Clock className="h-5 w-5 text-blue-500" />
            <span className="text-gray-900">Search History</span>
          </button>
          
          <hr className="my-2" />
          
          <button
            onClick={handleSignOut}
            disabled={loading}
            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-red-50 rounded-lg transition-colors text-red-600 disabled:opacity-50"
          >
            <LogOut className="h-5 w-5" />
            <span>{loading ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>
      </div>
    </>
  );
};