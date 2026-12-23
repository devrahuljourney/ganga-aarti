import { useEffect } from 'react';
import { useSite } from '../context/SiteProvider';

export function usePageTitle(title) {
  const { content, t } = useSite();
  const brand = t(content.brandFull);
  useEffect(() => {
    document.title = title ? `${title} · ${brand}` : `${brand} · ${t(content.tagline)}`;
  }, [title, brand, t, content.tagline]);
}
