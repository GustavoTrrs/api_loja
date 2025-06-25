import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './ProductForm.css';

const ProductForm = ({ onProductCreated }) => {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setMessage('');
  
  try {
    console.log("Enviando:", JSON.stringify({ product }));
    const response = await fetch('http://localhost:3000/api/v1/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ product })
    });

    const data = await response.json();
    console.log("Resposta:", data);

    if (!response.ok) {
      throw new Error(data.errors?.full_messages?.join(', ') || 'Erro desconhecido');
    }

    setMessage('Produto criado com sucesso!');
    setProduct({ name: '', price: '', description: '' });
    onProductCreated();
    
  } catch (error) {
    console.error("Erro completo:", error);
    setMessage(`Falha: ${error.message}`);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="product-form">
      <h2>Adicionar Novo Produto</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Preço:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            step="0.01"
            required
          />
        </div>
        
        <div className="form-group">
          <label>Descrição:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
          />
        </div>
        
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Enviando...' : 'Criar Produto'}
        </button>
        
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

ProductForm.propTypes = {
  onProductCreated: PropTypes.func.isRequired
};

export default ProductForm;