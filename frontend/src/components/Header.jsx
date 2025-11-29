import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Home, Package } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <img 
              src="/optiki_logo.png" 
              alt="Optiki Logo" 
              className="h-12 w-auto"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg shadow-md" style={{ display: 'none' }}>
              <div className="text-white font-bold text-xl">O</div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Optiki.eu</h1>
              <p className="text-xs text-slate-600">Πληροφοριακές Πινακίδες</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex space-x-2">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-slate-700 hover:text-blue-600"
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
