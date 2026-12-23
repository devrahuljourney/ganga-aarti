import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';

export function useMediaLibrary() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await api.media());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const upload = useCallback(async files => {
    if (!files?.length) return [];
    setProgress(0);
    try {
      const added = await api.upload(files, setProgress);
      setItems(list => [...added, ...list]);
      return added;
    } finally {
      setProgress(null);
    }
  }, []);

  const remove = useCallback(async name => {
    await api.deleteMedia(name);
    setItems(list => list.filter(item => item.name !== name));
  }, []);

  return { items, loading, progress, upload, remove, refresh };
}
