import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import TeamFeature from '../sections/TeamFeature/TeamFeature';
import TeamSizes from '../sections/TeamSizes/TeamSizes';
import AartiRite from '../sections/AartiRite/AartiRite';
import ClosingCta from '../sections/ClosingCta/ClosingCta';
import TeamGroup from './team/TeamGroup';
import TeamValues from './team/TeamValues';
import './team/Team.css';

export default function TeamPage() {
  const { content, t } = useSite();
  const { team } = content;
  usePageTitle(t(team.label));

  return (
    <>
      <PageHeader label={t(team.label)} title={t(team.title)} image={team.groupImage} crumbs={[{ label: t(team.label) }]} />
      <TeamFeature full />
      <TeamGroup />
      <TeamValues />
      <AartiRite />
      <TeamSizes />
      <ClosingCta />
    </>
  );
}
