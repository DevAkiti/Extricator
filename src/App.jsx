import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Gallery from './components/Gallery/Gallery';
import Team from './components/Team/Team';
import CTABanner from './components/CTABanner/CTABanner';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Stats />
      <Gallery />
      <Team />
      <CTABanner />
      <Footer />
    </div>
  );
}
