import React from 'react';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div>
      <h1>Sprint Planning App</h1>
      <Home />
      <Register />
      <Login />
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;