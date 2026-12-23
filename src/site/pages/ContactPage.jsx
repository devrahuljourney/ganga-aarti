import { useSite } from '../../context/SiteProvider';
import { usePageTitle } from '../../hooks/usePageTitle';
import PageHeader from '../layout/PageHeader/PageHeader';
import EnquiryWizard from '../enquiry/EnquiryWizard';
import Reveal from '../components/Reveal/Reveal';
import GangaLine from '../art/GangaLine';
import Faq from '../sections/Faq/Faq';
import ContactChannels from './contact/ContactChannels';
import PolicyLinks from './contact/PolicyLinks';
import './contact/Contact.css';

export default function ContactPage() {
  const { content, t } = useSite();
  const { enquiry } = content;
  usePageTitle(t(enquiry.label));

  return (
    <>
      <PageHeader label={t(enquiry.label)} title={t(enquiry.title)} sub={t(enquiry.sub)} crumbs={[{ label: t(enquiry.label) }]} />
      <section className="contact section theme-dark-2">
        <GangaLine from="left" to="left" />
        <div className="contact__grid container">
          <ContactChannels />
          <Reveal delay={0.15}>
            <EnquiryWizard />
          </Reveal>
        </div>
      </section>
      <Faq />
      <PolicyLinks />
    </>
  );
}
