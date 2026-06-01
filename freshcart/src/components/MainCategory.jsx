import React from 'react';
import './MainCategory.css'; 

function MainCategory({ categories, selected, setSelected }) {
  return (
    <div className="mainCat">
    
      <button
        onClick={() => setSelected(0)}
        className={selected === 0 ? "active" : ""}
      >
        All
      </button>

      
      {categories && categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setSelected(cat.id)}
          className={selected === cat.id ? "active" : ""}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}

export default MainCategory;