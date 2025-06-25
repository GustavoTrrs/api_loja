import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [activeItem, setActiveItem] = useState(null);

  const handleItemHover = (id) => {
    setActiveItem(id);
  };

  return (
    <header>
      <nav>
        <a href="/" className="logo">TITANMOTORS</a>
        <ul className="nav-header">
          <div 
            className="ponteiro" 
            style={{ 
              visibility: activeItem ? 'visible' : 'hidden',
              transform: activeItem ? `translateX(${Array.from({length: 4}).findIndex((_, i) => `txt${i+1}` === activeItem) * 100}px)` : 'none'
            }}
          ></div>
          {[1, 2, 3, 4].map((num) => (
            <li 
              key={num}
              id={`txt${num}`}
              onMouseEnter={() => handleItemHover(`txt${num}`)}
              onMouseLeave={() => handleItemHover(null)}
            >
              {['Home', 'Sobre', 'Contato', 'Produtos'][num-1]}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;