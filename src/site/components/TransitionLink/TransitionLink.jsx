import { useLocation } from 'react-router-dom';
import { pageTransition } from '../../../lib/transition';
import { scroller } from '../../../lib/scroller';

export default function TransitionLink({ to, children, onClick, ...rest }) {
  const location = useLocation();

  const handle = event => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (to === `${location.pathname}${location.search}`) {
      scroller.to(0);
      return;
    }
    pageTransition.go(to);
  };

  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
