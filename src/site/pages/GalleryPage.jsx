import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gsap, useGSAP, ScrollTrigger } from '../../lib/gsap';
import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import GangaLine from '../art/GangaLine';
import GalleryFilters from './gallery/GalleryFilters';
import GalleryTile from './gallery/GalleryTile';
import Lightbox from './gallery/Lightbox';
import ClosingCta from '../sections/ClosingCta/ClosingCta';
import './gallery/Gallery.css';

export default function GalleryPage() {
  const { content, t } = useSite();
  const { gallery, ceremonies } = content;
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const [open, setOpen] = useState(-1);
  const ref = useRef(null);
  usePageTitle(t(gallery.label));

  const filters = useMemo(() => {
    const used = new Set(gallery.items.map(item => item.category));
    return [{ slug: 'all', label: t(['सभी', 'All']) }, ...ceremonies.items.filter(item => used.has(item.slug)).map(item => ({ slug: item.slug, label: t(item.name) }))];
  }, [gallery.items, ceremonies.items, t]);

  const items = category === 'all' ? gallery.items : gallery.items.filter(item => item.category === category);

  useGSAP(
    () => {
      gsap.fromTo(ref.current.querySelectorAll('.gtile'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.06, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() });
    },
    { scope: ref, dependencies: [category] }
  );

  const choose = slug => setParams(slug === 'all' ? {} : { category: slug }, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHeader label={t(gallery.label)} title={t(gallery.title)} sub={t(gallery.sub)} crumbs={[{ label: t(gallery.label) }]} />
      <section ref={ref} className="gallery section theme-light">
        <GangaLine from="right" to="right" />
        <div className="container">
          <GalleryFilters filters={filters} active={category} onChange={choose} />
          <div className="gallery__grid">
            {items.map((item, i) => (
              <GalleryTile key={`${category}-${item.src}-${i}`} item={item} onOpen={() => setOpen(i)} />
            ))}
          </div>
        </div>
      </section>
      <ClosingCta />
      {open > -1 && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(-1)} />}
    </>
  );
}
