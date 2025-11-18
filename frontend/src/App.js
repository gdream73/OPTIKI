import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BusinessCardGenerator from './pages/BusinessCardGenerator';
import ProductsShowcase from './pages/ProductsShowcase';
import Header from './components/Header';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<BusinessCardGenerator />} />
          <Route path="/products" element={<ProductsShowcase />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;