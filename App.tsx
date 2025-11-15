import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Demo from './components/Demo';
import Stats from './components/Stats';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';

function App() {
  return (
    <div className="bg-[#0c0a18] text-white">
      <Header />
      <main>
        <Hero />
        <Demo />
        <Stats />
        <Features />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-t from-[#040209] to-[#0c0a18] py-12">
      <div className="container mx-auto px-6 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} AuraVoice. All rights reserved.</p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};


export default App;
