import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/api';

export default function ProductTable({ products, loading, params, setParams, total, pages, onRefresh }) {
  const [deleting, setDeleting] = useState(null);

  const handleSort = (field) => {
    setParams(p => ({ ...p, sort: field, page: 0 }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setDeleting(id);
    try { await productService.delete(id); onRefresh(); }
    catch (e) { alert('Delete failed'); }
    finally { setDeleting(null); }
  };

  const SortBtn = ({ field, label }) => (
    <button className={`sort-btn ${params.sort === field ? 'active' : ''}`}
            onClick={() => handleSort(field)}>
      {label} {params.sort === field ? '↓' : ''}
    </button>
  );

  return (
    <div className="table-wrapper">
      <div className="table-toolbar">
        <input
          className="search-input"
          placeholder="Search products, category, supplier…"
          value={params.search || ''}
          onChange={e => setParams(p => ({ ...p, search: e.target.value, page: 0 }))}
        />
        <select className="filter-select"
                value={params.category || ''}
                onChange={e => setParams(p => ({ ...p, category: e.target.value || undefined, page: 0 }))}>
          <option value="">All Categories</option>
          {['Electronics','Furniture','Stationery','Clothing','Medical','Other'].map(c =>
            <option key={c} value={c}>{c}</option>
          )}
        </select>
        <select className="filter-select"
                value={params.size}
                onChange={e => setParams(p => ({ ...p, size: Number(e.target.value), page: 0 }))}>
          {[10,25,50].map(n => <option key={n} value={n}>{n} / page</option>)}
        </select>
      </div>

      {loading ? (
        <div className="table-loading">Loading products…</div>
      ) : (
        <div className="table-scroll">
          <table className="product-table">
            <thead>
              <tr>
                <th><SortBtn field="productName" label="Product" /></th>
                <th><SortBtn field="category"    label="Category" /></th>
                <th><SortBtn field="quantity"    label="Qty" /></th>
                <th><SortBtn field="price"       label="Price" /></th>
                <th>Supplier</th>
                <th>SKU</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={8} className="table-empty">No products found</td></tr>
              ) : products.map(p => (
                <tr key={p.productId} className={p.isLowStock ? 'row-low-stock' : ''}>
                  <td className="cell-name">
                    <span className="product-name">{p.productName}</span>
                    {p.description && <span className="product-desc">{p.description.slice(0, 40)}…</span>}
                  </td>
                  <td><span className="badge badge-category">{p.category}</span></td>
                  <td className={p.isLowStock ? 'qty-low' : 'qty-ok'}>
                    {p.quantity}
                    {p.isLowStock && <span className="low-tag">LOW</span>}
                  </td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>{p.supplier || '—'}</td>
                  <td className="cell-sku">{p.sku || '—'}</td>
                  <td>
                    <span className={`badge ${p.isActive ? 'badge-active' : 'badge-inactive'}`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="cell-actions">
                    <Link to={`/products/${p.productId}/edit`} className="btn-edit">Edit</Link>
                    <button className="btn-delete"
                            disabled={deleting === p.productId}
                            onClick={() => handleDelete(p.productId)}>
                      {deleting === p.productId ? '…' : 'Del'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="table-footer">
        <span className="table-count">
          {total} product{total !== 1 ? 's' : ''} total
        </span>
        <div className="pagination">
          <button disabled={params.page === 0}
                  onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))}>← Prev</button>
          <span>Page {params.page + 1} of {pages || 1}</span>
          <button disabled={params.page + 1 >= pages}
                  onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}>Next →</button>
        </div>
      </div>
    </div>
  );
}
