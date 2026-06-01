import React from 'react';
import './CategoryBar.css';

const CategoryBar = () => {
  const navItems = [
    { id: 1, name: "All", icon: "/images/All.png" },
    { id: 2, name: "Cafe", icon: "/images/Cafe.png" },
    { id: 3, name: "Fresh", icon: "/images/Fresh.png" },
    { id: 4, name: "Toys", icon: "/images/Toys.png" },
    { id: 5, name: "Electronics", icon: "/images/Electronics.png" },
    { id: 6, name: "Mobile", icon: "/images/Mobile.png" },
    { id: 4, name: "Beauty", icon: "/images/Beauty.png" },
    { id: 4, name: "Fashion", icon: "/images/Fashion.png" },
  ];

  return (
    <div className="category-bar">
      {navItems.map((item) => (
        <div key={item.id} className="nav-pill">
          <img src={item.icon} alt={item.name} />
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default CategoryBar;