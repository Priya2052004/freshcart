import React, { useState } from 'react';
import './Home.css';
import products from '../data/product.json';
import categoryData from '../data/category.json';

function Home({ cart, onAddToCart, onRemoveFromCart, searchTerm, onProductClick }) {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [selectedSubCategory, setSelectedSubCategory] = useState(0);

  
  const filteredProducts = products.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 0 || p.maincategoryId === selectedCategory;
    const matchesSub = selectedSubCategory === 0 || p.subCategoryId === selectedSubCategory;
    
    return matchesSearch && matchesCat && matchesSub;
  });

  
  const handleMainCatClick = (id) => {
    setSelectedCategory(id);
    setSelectedSubCategory(0); 
  };

  return (
    <div className="home-container">
    
      <div className="category-bar">
        <button 
          onClick={() => handleMainCatClick(0)} 
          className={selectedCategory === 0 ? 'active' : ''}
        >
          All
        </button>
        {categoryData.maincategories.map(cat => (
          <button 
            key={cat.id} 
            onClick={() => handleMainCatClick(cat.id)} 
            className={selectedCategory === cat.id ? 'active' : ''}
          >
            {cat.name}
          </button>
        ))}
      </div>

      
      {selectedCategory !== 0 && (
        <div className="sub-category-bar">
          {categoryData.subcategories
            .filter(sub => sub.parentId === selectedCategory)
            .map(sub => (
              <button 
                key={sub.id} 
                onClick={() => setSelectedSubCategory(sub.id)} 
                className={selectedSubCategory === sub.id ? 'sub-active' : 'sub-btn'}
              >
                {sub.name}
              </button>
            ))
          }
        </div>
      )}

    
      <div className="products-grid">
        {filteredProducts.map(product => {
          const cartItem = cart.find(item => item.id === product.id);
          return (
            <div key={product.id} className="product-card" onClick={() => onProductClick(product)}>
              <div className="image-wrapper">
                <img src={`/images/${product.image}`} alt={product.name} />
              </div>
              <div className="product-details">
                <h3 className="product-name">{product.name}</h3>
                <div className="rating">★ {product.rating}</div>
                <p className="product-desc">{product.description}</p>
                <div className="price-row">
                  <span className="current-price">₹{product.price}</span>
                  {product.oldPrice && <span className="old-price">₹{product.oldPrice}</span>}
                  {cartItem ? (
                    <div className="qty-control">
                      <button onClick={(e) => { e.stopPropagation(); onRemoveFromCart(product); }}>-</button>
                      <span>{cartItem.quantity}</span>
                      <button onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}>+</button>
                    </div>
                  ) : (
                    <button className="add-btn" onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}>Add</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;