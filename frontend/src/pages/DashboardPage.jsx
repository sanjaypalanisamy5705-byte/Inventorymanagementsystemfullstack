import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import DashboardCards from '../components/dashboard/DashboardCards';
import { useDashboardStats } from '../hooks/useProducts';
import { productService, transactionService } from '../services/api';

export default function DashboardPage() {
  const { stats, loading } = useDashboardStats();
  const [lowStock, setLowStock]       = useState([]);
  const [recent,   setRecent]         = useState([]);
  const [loadingAux, setLoadingAux]   = useState(true);

  useEffect(() => {
    Promise.all([
      productService.getLowStock(),
      transactionService.getRecent(8),
    ]).then(([ls, tx]) => {
      setLowStock(ls.data);
      setRecent(tx.data);
    }).finally(() => setLoadingAux(false));
  }, []);

  const txColor = (type) =>
    type === 'IN' ? 'tx-in' : type === 'OUT' ? 'tx-out' : 'tx-adj';

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Dashboard</h1>
            <p className="page-subtitle">Inventory overview at a glance</p>
          </div>
          <Link to="/products/add" className="btn-primary">+ Add Product</Link>
        </div>

        <DashboardCards stats={stats} loading={loading} />

        <div className="dashboard-grid">
          {/* Low Stock Panel */}
          <section className="panel">
            <div className="panel-header">
              <h2>Low Stock Alerts</h2>
              <Link to="/products?filter=lowstock" className="panel-link">View all →</Link>
            </div>
            {loadingAux ? <div className="panel-loading">Loading…</div> : (
              lowStock.length === 0
                ? <p className="panel-empty">All stock levels are healthy ✓</p>
                : <ul className="low-stock-list">
                    {lowStock.slice(0, 6).map(p => (
                      <li key={p.productId} className="low-stock-item">
                        <div>
                          <span className="item-name">{p.productName}</span>
                          <span className="item-cat">{p.category}</span>
                        </div>
                        <div className="item-qty">
                          <span className="qty-badge qty-danger">{p.quantity} left</span>
                          <span className="qty-threshold">min {p.lowStockThreshold}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
            )}
          </section>

          {/* Recent Transactions */}
          <section className="panel">
            <div className="panel-header">
              <h2>Recent Transactions</h2>
              <Link to="/reports" className="panel-link">Full report →</Link>
            </div>
            {loadingAux ? <div className="panel-loading">Loading…</div> : (
              recent.length === 0
                ? <p className="panel-empty">No transactions yet</p>
                : <ul className="tx-list">
                    {recent.map(t => (
                      <li key={t.transactionId} className="tx-item">
                        <span className={`tx-badge ${txColor(t.transactionType)}`}>
                          {t.transactionType}
                        </span>
                        <div className="tx-detail">
                          <span className="tx-product">{t.product?.productName}</span>
                          <span className="tx-note">{t.referenceNote || '—'}</span>
                        </div>
                        <span className="tx-qty">
                          {t.transactionType === 'OUT' ? '−' : '+'}{t.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
