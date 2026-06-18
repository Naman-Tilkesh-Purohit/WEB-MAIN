import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FAQSection from '../components/FAQSection';

export const FAQPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <div className="pt-16">
        <FAQSection />
      </div>
      <Footer />
    </div>
  );
};

export default FAQPage;
