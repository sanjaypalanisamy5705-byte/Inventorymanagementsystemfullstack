// ─── ProductsPage.jsx ────────────────────────────────────────
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import ProductTable from '../components/products/ProductTable';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../context/AuthContext';

export function ProductsPage() {
  const { products, total, pages, loading, params, setParams, refetch } = useProducts();
  const { isManager } = useAuth();

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Products</h1>
            <p className="page-subtitle">{total} items in inventory</p>
          </div>
          {isManager && <Link to="/products/add" className="btn-primary">+ Add Product</Link>}
        </div>
        <ProductTable
          products={products} loading={loading}
          params={params} setParams={setParams}
          total={total} pages={pages} onRefresh={refetch} />
      </main>
    </div>
  );
}

// ─── AddProductPage.jsx ──────────────────────────────────────
import AddProductForm from '../components/products/AddProductForm';

export function AddProductPage() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Add Product</h1>
            <p className="page-subtitle">Register a new inventory item</p>
          </div>
        </div>
        <div className="form-container">
          <AddProductForm />
        </div>
      </main>
    </div>
  );
}

// ─── UpdateProductPage.jsx ───────────────────────────────────
import UpdateProductForm from '../components/products/UpdateProductForm';

export function UpdateProductPage() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Edit Product</h1>
            <p className="page-subtitle">Update product details and stock levels</p>
          </div>
        </div>
        <div className="form-container">
          <UpdateProductForm />
        </div>
      </main>
    </div>
  );
}
