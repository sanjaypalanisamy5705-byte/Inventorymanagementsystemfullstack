import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import { transactionService, productService } from '../services/api';

export default function ReportsPage() {
  const [transactions, setTransactions] = useState([]);
  const [categories,   setCategories]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [page, setPage]                 = useState(0);
  const [total, setTotal]               = useState(0);
  const [filter, setFilter]             = useState('');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      transactionService.getAll({ page, size: 20 }),
      productService.getCategories(),
    ]).then(([tx, cats]) => {
      setTransactions(tx.data.content || []);
      setTotal(tx.data.totalElements || 0);
      setCategories(cats.data || []);
    }).finally(() => setLoading(false));
  }, [page]);

  const filtered = filter
    ? transactions.filter(t => t.transactionType === filter)
    : transactions;

  const txColor = t => t === 'IN' ? '#22c55e' : t === 'OUT' ? '#ef4444' : '#f59e0b';

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Reports</h1>
            <p className="page-subtitle">Transaction history and inventory movements</p>
          </div>
          <div style={{ display:'flex', gap:'8px' }}>
            {['','IN','OUT','ADJUSTMENT'].map(f => (
              <button key={f}
                      className={`btn-filter ${filter === f ? 'active' : ''}`}
                      onClick={() => setFilter(f)}>
                {f || 'All'}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper">
          {loading ? (
            <div className="table-loading">Loading transactions…</div>
          ) : (
            <div className="table-scroll">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Type</th>
                    <th>Qty</th>
                    <th>Note</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0
                    ? <tr><td colSpan={6} className="table-empty">No transactions found</td></tr>
                    : filtered.map(t => (
                      <tr key={t.transactionId}>
                        <td className="cell-sku">#{t.transactionId}</td>
                        <td>{t.product?.productName || '—'}</td>
                        <td>
                          <span className="badge"
                                style={{ background: txColor(t.transactionType) + '22',
                                         color: txColor(t.transactionType),
                                         borderColor: txColor(t.transactionType) + '44' }}>
                            {t.transactionType}
                          </span>
                        </td>
                        <td style={{ fontWeight:500, color: t.transactionType === 'OUT' ? '#ef4444' : '#22c55e' }}>
                          {t.transactionType === 'OUT' ? '−' : '+'}{t.quantity}
                        </td>
                        <td style={{ color:'var(--text-muted)', fontSize:'13px' }}>
                          {t.referenceNote || '—'}
                        </td>
                        <td style={{ fontSize:'13px', color:'var(--text-muted)' }}>
                          {t.transactionDate ? new Date(t.transactionDate).toLocaleString() : '—'}
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          )}
          <div className="table-footer">
            <span className="table-count">{total} total transactions</span>
            <div className="pagination">
              <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>← Prev</button>
              <span>Page {page + 1}</span>
              <button onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
