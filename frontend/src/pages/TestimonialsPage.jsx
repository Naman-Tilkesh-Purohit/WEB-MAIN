import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';

export const TestimonialsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <div className="pt-16">
        <TestimonialsSection />
      </div>
      <Footer />
    </div>
  );
};

export default TestimonialsPage;
