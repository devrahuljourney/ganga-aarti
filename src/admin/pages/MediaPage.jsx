import { useMediaLibrary } from '../hooks/useMediaLibrary';
import { useToast } from '../hooks/useToast';
import PageHeader from '../components/PageHeader';
import UploadZone from '../components/UploadZone';
import MediaCard from '../components/MediaCard';
import EmptyState from '../components/EmptyState';

export default function MediaPage() {
  const { items, loading, progress, upload, remove } = useMediaLibrary();
  const toast = useToast();

  const add = async files => {
    try {
      const added = await upload(files);
      toast(`${added.length} file${added.length === 1 ? '' : 's'} uploaded`);
    } catch {
      toast('Upload failed. The file may be too large.', 'error');
    }
  };

  const copy = async url => {
    await navigator.clipboard.writeText(new URL(url, window.location.origin).href);
    toast('Link copied');
  };

  const del = async item => {
    if (!window.confirm('Delete this file? If the website uses it, that spot will be empty.')) return;
    await remove(item.name);
    toast('Deleted');
  };

  return (
    <>
      <PageHeader title="Photos & videos" sub="Upload here, then choose them in Website content. Short videos (under 20 seconds) load fastest." />
      <UploadZone onFiles={add} progress={progress} />
      {!loading && !items.length && <EmptyState title="No uploads yet" text="Photos and videos you upload appear here." />}
      <div className="a-media-grid">
        {items.map(item => (
          <MediaCard key={item.name} item={item} onCopy={copy} onDelete={del} />
        ))}
      </div>
    </>
  );
}
