import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsData = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", price: 15, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1b7e?w=500" },
      { name: "Spider Plant", price: 12, image: "https://images.unsplash.com/photo-1615555138112-9c1050e80708?w=500" },
      { name: "Peace Lily", price: 20, image: "https://images.unsplash.com/photo-1593482892644-8ea98c4d8e87?w=500" },
      { name: "Boston Fern", price: 18, image: "https://images.unsplash.com/photo-1620127027585-6126f582f3c7?w=500" },
      { name: "Rubber Plant", price: 22, image: "https://images.unsplash.com/photo-1615555138112-9c1050e80708?w=500" },
      { name: "Aloe Vera", price: 10, image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d737bf?w=500" },
    ]
  },
  {
    category: "Succulents",
    plants: [
      { name: "Echeveria", price: 8, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500" },
      { name: "Jade Plant", price: 14, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1b7e?w=500" },
      { name: "Zebra Plant", price: 9, image: "https://images.unsplash.com/photo-1615555138112-9c1050e80708?w=500" },
      { name: "Burro's Tail", price: 16, image: "https://images.unsplash.com/photo-1593482892644-8ea98c4d8e87?w=500" },
      { name: "String of Pearls", price: 18, image: "https://images.unsplash.com/photo-1620127027585-6126f582f3c7?w=500" },
      { name: "Panda Plant", price: 11, image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d737bf?w=500" },
    ]
  },
  {
    category: "Flowering Plants",
    plants: [
      { name: "Orchid", price: 25, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500" },
      { name: "African Violet", price: 12, image: "https://images.unsplash.com/photo-1593482892290-f54927ae1b7e?w=500" },
      { name: "Anthurium", price: 22, image: "https://images.unsplash.com/photo-1615555138112-9c1050e80708?w=500" },
      { name: "Bromeliad", price: 19, image: "https://images.unsplash.com/photo-1593482892644-8ea98c4d8e87?w=500" },
      { name: "Christmas Cactus", price: 15, image: "https://images.unsplash.com/photo-1620127027585-6126f582f3c7?w=500" },
      { name: "Poinsettia", price: 14, image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d737bf?w=500" },
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const isAddedToCart = (name) => {
    return cartItems.some(item => item.name === name);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, cost: plant.price, image: plant.image }));
  };

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div className="nav-links">
          <span onClick={() => setShowCart(false)}>Plants</span>
          <span onClick={() => setShowCart(true)}>
            Cart <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>
            ({totalItems})
          </span>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="product-container">
          {plantsData.map((category, index) => (
            <div key={index} className="category-section">
              <h3>{category.category}</h3>
              <div className="product-grid">
                {category.plants.map((plant, pIndex) => (
                  <div key={pIndex} className="product-card">
                    <img src={plant.image} alt={plant.name} />
                    <h4>{plant.name}</h4>
                    <p>${plant.price}</p>
                    <button 
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAddedToCart(plant.name)}
                    >
                      {isAddedToCart(plant.name) ? 'Added' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
