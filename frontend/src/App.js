import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BusinessCardGenerator from './pages/BusinessCardGenerator';
import ProductsShowcase from './pages/ProductsShowcase';
import ProjectsGallery from './pages/ProjectsGallery';
import AdminPanel from './pages/AdminPanel';
import Header from './components/Header';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<BusinessCardGenerator />} />
          <Route path="/products" element={<ProductsShowcase />} />
          <Route path="/projects" element={<ProjectsGallery />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;