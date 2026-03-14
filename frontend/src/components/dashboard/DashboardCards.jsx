import React from 'react';

export default function DashboardCards({ stats, loading }) {
  if (loading) return <div className="cards-grid">{[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}</div>;

  const cards = [
    { label: 'Total Products',     value: stats?.totalProducts     ?? 0,  icon: '▦', color: 'blue',   suffix: '' },
    { label: 'Low Stock Alerts',   value: stats?.lowStockCount     ?? 0,  icon: '⚠', color: 'amber',  suffix: '' },
    { label: "Today's Movements",  value: stats?.todayTransactions ?? 0,  icon: '↕', color: 'teal',   suffix: '' },
    { label: 'Inventory Value',    value: stats?.totalInventoryValue ?? 0, icon: '₹', color: 'green',  suffix: '', isCurrency: true },
  ];

  return (
    <div className="cards-grid">
      {cards.map(c => (
        <div key={c.label} className={`stat-card stat-card--${c.color}`}>
          <div className="stat-card__icon">{c.icon}</div>
          <div className="stat-card__body">
            <p className="stat-card__label">{c.label}</p>
            <p className="stat-card__value">
              {c.isCurrency
                ? `$${Number(c.value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : Number(c.value).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkeletonCard() {
  return <div className="stat-card stat-card--skeleton"><div className="skeleton-block" /></div>;
}
