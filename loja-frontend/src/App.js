import React, { useState } from 'react';
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [, setRefreshKey] = useState(0);

  return (
    <div className="App">
      <Header />
      <main>
        <h1>Bem-vindo à TITANMOTORS</h1>
        <p>Sua loja especializada em peças automotivas</p>
        <ProductForm onProductCreated={() => setRefreshKey(prev => prev + 1)} />
        <ProductList key={Date.now()} />
      </main>
      
    </div>
  );
}

export default App;
