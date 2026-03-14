import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productService } from '../../services/api';

const CATEGORIES = ['Electronics','Furniture','Stationery','Clothing','Medical','Other'];

export default function UpdateProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm]       = useState(null);
  const [errors, setErrors]   = useState({});
  const [saving, setSaving]   = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getById(id)
      .then(r => setForm({
        productName:       r.data.productName       || '',
        category:          r.data.category          || '',
        quantity:          r.data.quantity          ?? '',
        price:             r.data.price             ?? '',
        supplier:          r.data.supplier          || '',
        sku:               r.data.sku               || '',
        lowStockThreshold: r.data.lowStockThreshold ?? 10,
        description:       r.data.description       || '',
      }))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="loading-block">Loading product…</div>;
  if (!form)   return null;

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.productName.trim()) e.productName = 'Required';
    if (!form.category)           e.category    = 'Required';
    if (isNaN(Number(form.quantity)) || Number(form.quantity) < 0) e.quantity = 'Must be ≥ 0';
    if (isNaN(Number(form.price))    || Number(form.price)    < 0) e.price    = 'Must be ≥ 0';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      await productService.update(id, {
        ...form,
        quantity: Number(form.quantity),
        price:    Number(form.price),
        lowStockThreshold: Number(form.lowStockThreshold),
      });
      navigate('/products', { state: { updated: true } });
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Update failed' });
    } finally { setSaving(false); }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      {errors.submit && <div className="alert alert-error">{errors.submit}</div>}
      <div className="form-grid">
        <Field label="Product Name *" error={errors.productName}>
          <input value={form.productName} onChange={e => set('productName', e.target.value)}
                 className={errors.productName ? 'error' : ''} />
        </Field>
        <Field label="Category *" error={errors.category}>
          <select value={form.category} onChange={e => set('category', e.target.value)}
                  className={errors.category ? 'error' : ''}>
            <option value="">Select…</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Quantity *" error={errors.quantity}>
          <input type="number" min="0" value={form.quantity}
                 onChange={e => set('quantity', e.target.value)}
                 className={errors.quantity ? 'error' : ''} />
        </Field>
        <Field label="Price ($) *" error={errors.price}>
          <input type="number" min="0" step="0.01" value={form.price}
                 onChange={e => set('price', e.target.value)}
                 className={errors.price ? 'error' : ''} />
        </Field>
        <Field label="Supplier">
          <input value={form.supplier} onChange={e => set('supplier', e.target.value)} />
        </Field>
        <Field label="SKU">
          <input value={form.sku} onChange={e => set('sku', e.target.value)} />
        </Field>
        <Field label="Low Stock Threshold">
          <input type="number" min="0" value={form.lowStockThreshold}
                 onChange={e => set('lowStockThreshold', e.target.value)} />
        </Field>
      </div>
      <Field label="Description">
        <textarea rows={3} value={form.description}
                  onChange={e => set('description', e.target.value)} />
      </Field>
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Updating…' : 'Update Product'}
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="form-field">
      <label className="form-label">{label}</label>
      {children}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
