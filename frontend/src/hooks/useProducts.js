import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/api';

export function useProducts(initialParams = {}) {
  const [products, setProducts]   = useState([]);
  const [total, setTotal]         = useState(0);
  const [pages, setPages]         = useState(0);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [params, setParams]       = useState({ page:0, size:10, sort:'createdDate', ...initialParams });

  const fetch = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data } = await productService.getAll(params);
      setProducts(data.products);
      setTotal(data.totalElements);
      setPages(data.totalPages);
    } catch (e) { setError(e.response?.data?.message || 'Failed to load products'); }
    finally { setLoading(false); }
  }, [params]);

  useEffect(() => { fetch(); }, [fetch]);

  return { products, total, pages, loading, error, params, setParams, refetch: fetch };
}

export function useDashboardStats() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getStats()
      .then(r => setStats(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}
