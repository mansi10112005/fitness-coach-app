import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import Services from '../components/Services';
import Plans from '../components/Plans';
import Trainers from '../components/Trainers';
import Testimonials from '../components/Testimonials';
import BmiCalculator from '../components/BmiCalculator';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import Footer from '../components/Footer';


function Landing() {
  return (
    <div className="bg-bg">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Services />
      <Plans />
      <Trainers />
      <Testimonials />
      <BmiCalculator />
      <Faq />
      <Contact />
      <Footer />
      {/* Plans, Trainers, Testimonials, BMI Calculator, FAQ, Contact, Footer added next */}
    </div>
  );
}

export default Landing;