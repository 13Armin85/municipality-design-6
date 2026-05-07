import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { MapSection } from './components/MapSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white" dir="rtl">
      <Header />
      <Hero />
      <Services />
      <MapSection />
      <Footer />
    </div>
  );
}