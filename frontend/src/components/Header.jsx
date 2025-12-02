import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Home, Package } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-teal-700 via-cyan-800 to-teal-800 border-b-2 border-cyan-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo - Improved Aesthetic */}
          <div 
            className="cursor-pointer flex items-center"
            onClick={() => navigate('/')}
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-2 hover:shadow-xl transition-all duration-300 hover:scale-105">
              <img 
                src="/optiki_logo.png" 
                alt="Optiki" 
                className="h-10 w-auto"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex space-x-2">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-white hover:text-white hover:bg-cyan-600/80 font-medium transition-all duration-200"
            >
              <Home className="mr-2 h-4 w-4" />
              Αρχική
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
