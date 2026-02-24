import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import MembersGrid from '@/components/MembersGrid';
import ScoreCalculator from '@/components/ScoreCalculator';
import RobotTimeline from '@/components/RobotTimeline';
import VideoGallery from '@/components/VideoGallery';
import AwardsGrid from '@/components/AwardsGrid';
import Footer from '@/components/Footer';
import { COMPETITION } from '@/lib/content';
import GlobalFootprintsSection from '@/components/GlobalFootprintsSection';

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />

      <Section
        id='team'
        eyebrow='TEAM MEMBERS'
        title='Meet 63330Z ZEN'
        subtitle='Get to know the members of Team 63330Z ZEN.'
      >
        <MembersGrid />
      </Section>

      <Section
        id='competition'
        eyebrow='COMPETITION'
        title={COMPETITION.title}
        subtitle={COMPETITION.description}
      >
        <ScoreCalculator />
      </Section>

      <Section
        id='robots'
        eyebrow='ROBOT VERSIONS'
        title='Our robot evolution'
        subtitle='Follow our robot build journey and see how each version changed through testing, driver feedback, and competition experience.'
      >
        <RobotTimeline />
      </Section>

      <Section
        id='videos'
        eyebrow='VIDEOS'
        title='63330Z Video Hub'
        subtitle='This is our team members’ YouTube channel, where we regularly share robot updates, match videos, and competition journey videos—follow to stay tuned!'
      >
        <VideoGallery />
      </Section>

      <Section
        id='awards'
        eyebrow='AWARDS'
        title='Awards & highlights'
        subtitle='Our awards and results so far this season.'
      >
        <AwardsGrid />
      </Section>
      <GlobalFootprintsSection />
      <Footer />
    </main>
  );
}
