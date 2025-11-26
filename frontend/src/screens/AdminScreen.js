import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function AdminScreen() {
  return (
    <div>
      <h2>Admin Paneli</h2>
      <nav>
        <ul>
          <li><Link to="products">Ürünleri Yönet</Link></li>
          <li><Link to="categories">Kategorileri Yönet</Link></li>
          <li><Link to="orders">Siparişleri Yönet</Link></li>
        </ul>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}

export default AdminScreen;
