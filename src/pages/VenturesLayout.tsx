import { useEffect } from 'react';
import Footer from '../components/footer/Footer';
import AllVentures from '../components/ventures/AllVentures';

export default function VenturesLayout() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, []);
  return (
    <div style={{ marginTop: '30px' }}>
      <AllVentures />
      <Footer />
    </div>
  );
}
