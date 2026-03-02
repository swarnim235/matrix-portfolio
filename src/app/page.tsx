import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import Projects from '@/components/Projects';
import SocialLinks from '@/components/SocialLinks';

export default function Home() {
  return (
    <main className="bg-[#121212]">
      <ScrollyCanvas />
      <Overlay />
      <SocialLinks />
      <Projects />
    </main>
  );
}
