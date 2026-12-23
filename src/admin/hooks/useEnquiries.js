import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';

export function useEnquiries() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await api.enquiries());
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const update = useCallback(async (id, patch) => {
    setItems(list => list.map(item => (item.id === id ? { ...item, ...patch } : item)));
    await api.updateEnquiry(id, patch);
  }, []);

  const remove = useCallback(async id => {
    setItems(list => list.filter(item => item.id !== id));
    await api.deleteEnquiry(id);
  }, []);

  return { items, loading, error, refresh, update, remove };
}
