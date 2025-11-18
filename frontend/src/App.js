import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BusinessCardGenerator from './pages/BusinessCardGenerator';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BusinessCardGenerator />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;