import React from 'react';
import { Leaf, Menu, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onMenuClick?: () => void;
  onAuthClick?: () => void;
  onProfileClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, onAuthClick, onProfileClick }) => {
  const { user } = useAuth();

  return (
    <header className="relative text-white shadow-lg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-600/95 to-emerald-700/95 z-0"></div>
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.3
      }}></div>
      <div className="max-w-6xl mx-auto px-4 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                Mauritius FruitFinder
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {user ? (
              <button
                onClick={onProfileClick}
                className="flex items-center space-x-2 p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Profile"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:inline text-sm">
                  {user.email?.split('@')[0]}
                </span>
              </button>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors font-medium"
              >
                Sign In
              </button>
            )}

            {onMenuClick && (
              <button
                onClick={onMenuClick}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                title="Menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
