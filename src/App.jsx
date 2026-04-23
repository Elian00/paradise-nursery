import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="App">
      {!started ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Your one-stop shop for beautiful, healthy houseplants. Bring nature into your home today!</p>
            <button className="get-started-btn" onClick={() => setStarted(true)}>
              Get Started
            </button>
          </div>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;
