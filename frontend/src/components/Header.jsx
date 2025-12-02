import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Home, Package } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-teal-700 via-cyan-800 to-teal-800 border-b-2 border-cyan-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="cursor-pointer"
            onClick={() => navigate('/')}
          >
            <img 
              src="/optiki_logo.png" 
              alt="Optiki Logo" 
              className="h-14 w-auto"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg shadow-md" style={{ display: 'none' }}>
              <div className="text-white font-bold text-xl">Optiki</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex space-x-2">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-white hover:text-cyan-200 hover:bg-white/10 font-medium"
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
