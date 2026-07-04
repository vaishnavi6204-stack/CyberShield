import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import LearningModules from '../components/LearningModules';
import CyberTools from '../components/CyberTools';
import Quiz from '../components/Quiz';
import PhishingDetectorDemo from '../components/PhishingDetectorDemo';
import CareerRoadmap from '../components/CareerRoadmap';
import BlogPreview from '../components/BlogPreview';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cyber-dark">
      <Navigation />
      <main>
        <Hero />
        <About />
        <LearningModules />
        <CyberTools />
        <Quiz />
        <PhishingDetectorDemo />
        <CareerRoadmap />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
