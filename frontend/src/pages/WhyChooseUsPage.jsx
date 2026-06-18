import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhyChooseUsSection from '../components/WhyChooseUsSection';

export const WhyChooseUsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <div className="pt-16">
        <WhyChooseUsSection />
      </div>
      <Footer />
    </div>
  );
};

export default WhyChooseUsPage;
