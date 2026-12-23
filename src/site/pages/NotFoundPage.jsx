import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import TransitionLink from '../components/TransitionLink/TransitionLink';
import Icon from '../components/Icon/Icon';

export default function NotFoundPage() {
  const { content, t } = useSite();
  usePageTitle('404');

  return (
    <PageHeader label="404" title={t(content.ui.notFound)} sub={t(['शायद यह पृष्ठ गंगा की लहरों में बह गया।', 'Perhaps this page drifted away on the Ganga.'])}>
      <TransitionLink to="/" className="btn btn--ghost">
        <Icon name="arrowLeft" />
        {t(content.ui.home)}
      </TransitionLink>
    </PageHeader>
  );
}
