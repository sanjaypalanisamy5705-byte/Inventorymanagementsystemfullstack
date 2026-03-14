import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../../services/api';

const INITIAL = { productName:'', category:'', quantity:'', price:'', supplier:'', sku:'', lowStockThreshold:'10', description:'' };
const CATEGORIES = ['Electronics','Furniture','Stationery','Clothing','Medical','Other'];

export default function AddProductForm() {
  const [form, setForm]       = useState(INITIAL);
  const [errors, setErrors]   = useState({});
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.productName.trim()) e.productName = 'Product name is required';
    if (!form.category)           e.category    = 'Select a category';
    if (form.quantity === '' || isNaN(Number(form.quantity)) || Number(form.quantity) < 0)
      e.quantity = 'Valid quantity required (≥ 0)';
    if (form.price === '' || isNaN(Number(form.price)) || Number(form.price) < 0)
      e.price = 'Valid price required (≥ 0)';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSaving(true);
    try {
      await productService.create({
        ...form,
        quantity: Number(form.quantity),
        price:    Number(form.price),
        lowStockThreshold: Number(form.lowStockThreshold) || 10,
      });
      setSuccess(true);
      setTimeout(() => navigate('/products'), 1200);
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Save failed — please try again' });
    } finally { setSaving(false); }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      {success && <div className="alert alert-success">Product created! Redirecting…</div>}
      {errors.submit && <div className="alert alert-error">{errors.submit}</div>}

      <div className="form-grid">
        <Field label="Product Name *" error={errors.productName}>
          <input value={form.productName} onChange={e => set('productName', e.target.value)}
                 placeholder="e.g. Laptop Pro 15" className={errors.productName ? 'error' : ''} />
        </Field>

        <Field label="Category *" error={errors.category}>
          <select value={form.category} onChange={e => set('category', e.target.value)}
                  className={errors.category ? 'error' : ''}>
            <option value="">Select category…</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Quantity *" error={errors.quantity}>
          <input type="number" min="0" value={form.quantity}
                 onChange={e => set('quantity', e.target.value)}
                 placeholder="0" className={errors.quantity ? 'error' : ''} />
        </Field>

        <Field label="Price ($) *" error={errors.price}>
          <input type="number" min="0" step="0.01" value={form.price}
                 onChange={e => set('price', e.target.value)}
                 placeholder="0.00" className={errors.price ? 'error' : ''} />
        </Field>

        <Field label="Supplier">
          <input value={form.supplier} onChange={e => set('supplier', e.target.value)}
                 placeholder="Supplier name" />
        </Field>

        <Field label="SKU">
          <input value={form.sku} onChange={e => set('sku', e.target.value)}
                 placeholder="e.g. ELEC-001" />
        </Field>

        <Field label="Low Stock Threshold">
          <input type="number" min="0" value={form.lowStockThreshold}
                 onChange={e => set('lowStockThreshold', e.target.value)} />
        </Field>
      </div>

      <Field label="Description">
        <textarea rows={3} value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Optional product description…" />
      </Field>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={() => navigate('/products')}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Add Product'}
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
