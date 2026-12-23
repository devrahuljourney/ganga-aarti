import TransitionLink from '../../components/TransitionLink/TransitionLink';
import Icon from '../../components/Icon/Icon';

export default function NoticeBar({ text }) {
  return (
    <TransitionLink to="/contact" className="notice">
      <span>{text}</span>
      <Icon name="arrow" size={13} />
    </TransitionLink>
  );
}
