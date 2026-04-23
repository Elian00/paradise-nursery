import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalCost = cartItems.reduce((acc, item) => acc + (item.cost * item.quantity), 0);

  const handleIncrease = (name) => {
    dispatch(updateQuantity({ name, amount: 1 }));
  };

  const handleDecrease = (name) => {
    dispatch(updateQuantity({ name, amount: -1 }));
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      <h3>Total Cart Amount: ${totalCost.toFixed(2)}</h3>
      
      <div className="cart-items">
        {cartItems.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <h4>{item.name}</h4>
              <p>Unit Price: ${item.cost.toFixed(2)}</p>
              <p>Total: ${(item.cost * item.quantity).toFixed(2)}</p>
            </div>
            <div className="cart-controls">
              <button onClick={() => handleDecrease(item.name)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrease(item.name)}>+</button>
              <button onClick={() => handleRemove(item.name)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {cartItems.length === 0 && <p>Your cart is empty.</p>}

      <div className="cart-actions">
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button onClick={() => alert('Coming Soon!')}>Checkout</button>
      </div>
    </div>
  );
}

export default CartItem;
