import MediaFrame from '../../components/MediaFrame/MediaFrame';

const SHAPES = ['tall', 'wide', 'tall', 'square', 'wide', 'tall'];

export default function MomentCard({ item, index, caption }) {
  const shape = SHAPES[index % SHAPES.length];
  return (
    <figure className={`moment moment--${shape}`}>
      <MediaFrame src={item.src} poster={item.poster} alt={caption} />
      <figcaption>
        <span>{String(index + 1).padStart(2, '0')}</span>
        {caption}
      </figcaption>
    </figure>
  );
}
