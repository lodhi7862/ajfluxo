import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CEOSection from './components/CEOSection';
import ProductCategories from './components/ProductCategories';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0D1117' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CEOSection />
        <ProductCategories />
        <WhyChooseUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
