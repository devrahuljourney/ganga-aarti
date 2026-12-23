import { useSite } from '../../../context/SiteProvider';
import MediaFrame, { isVideo } from '../../components/MediaFrame/MediaFrame';
import Icon from '../../components/Icon/Icon';

export default function GalleryTile({ item, onOpen }) {
  const { t } = useSite();
  const caption = t(item.caption);

  return (
    <figure className="gtile">
      <button className="gtile__btn" onClick={onOpen} aria-label={caption}>
        <MediaFrame src={item.src} poster={item.poster} alt={caption} />
        {isVideo(item.src) && (
          <span className="gtile__play">
            <Icon name="play" size={14} />
          </span>
        )}
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
