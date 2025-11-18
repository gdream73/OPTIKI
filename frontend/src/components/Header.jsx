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
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2 rounded-lg shadow-md">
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
              variant={location.pathname === '/' ? 'default' : 'ghost'}
              onClick={() => navigate('/')}
              className={location.pathname === '/' ? 'bg-blue-600 text-white' : ''}
            >
              <Home className="mr-2 h-4 w-4" />
              Αρχική
            </Button>
            <Button
              variant={location.pathname === '/products' ? 'default' : 'ghost'}
              onClick={() => navigate('/products')}
              className={location.pathname === '/products' ? 'bg-blue-600 text-white' : ''}
            >
              <Package className="mr-2 h-4 w-4" />
              Προϊόντα
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
