import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { setIn } from '../../lib/path';

export function useContentDraft() {
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.content().then(data => {
      setDraft(data);
      setSaved(data);
    });
  }, []);

  const change = useCallback((path, value) => setDraft(current => setIn(current, path, value)), []);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      const result = await api.saveContent(draft);
      setDraft(result);
      setSaved(result);
    } finally {
      setSaving(false);
    }
  }, [draft]);

  const discard = useCallback(() => setDraft(saved), [saved]);
  const dirty = draft && saved && JSON.stringify(draft) !== JSON.stringify(saved);

  return { draft, change, save, discard, saving, dirty };
}
