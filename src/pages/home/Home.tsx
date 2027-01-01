import ContactMe from '../../components/contactMe/ContactMe';
import Experience from '../../components/experience/Experience';
import Footer from '../../components/footer/Footer';
import HeroSection from '../../components/heroSection/HeroSection';
import Ventures from '../../components/ventures/Ventures';

export default function Home() {
  return (
    <div className="home-container">
      <HeroSection />
      <Experience />
      <Ventures />
      <ContactMe />
      <Footer />
    </div>
  );
}
