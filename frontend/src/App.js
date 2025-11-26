import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

import Home from './components/Home';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Account from './components/Account';
import AdminScreen from './screens/AdminScreen';
import ProductListScreen from './screens/ProductListScreen';
import ProductEditScreen from './screens/ProductEditScreen';
import CategoryListScreen from './screens/CategoryListScreen';
import CategoryEditScreen from './screens/CategoryEditScreen';
import OrderListScreen from './screens/OrderListScreen';
import OrderDetailScreen from './screens/OrderDetailScreen';


function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>Pastel Giyim</h1>
          <nav>
            <ul>
              <li><Link to="/">Ana Sayfa</Link></li>
              <li><Link to="/products">Ürünler</Link></li>
              <li><Link to="/cart">Sepet</Link></li>
              <li><Link to="/account">Hesabım</Link></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
            <Route path="/admin" element={<AdminScreen />}>
              <Route path="products" element={<ProductListScreen />} />
              <Route path="products/:id/edit" element={<ProductEditScreen />} />
              <Route path="categories" element={<CategoryListScreen />} />
              <Route path="categories/:id/edit" element={<CategoryEditScreen />} />
              <Route path="orders" element={<OrderListScreen />} />
              <Route path="orders/:id" element={<OrderDetailScreen />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
