import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowLeft, Sparkles, Briefcase, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const CareerOptionsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden relative">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-12 lg:pt-36 bg-gradient-to-br from-white via-slate-50 to-teal-50/20 bg-grid-subtle overflow-hidden">
        {/* Animated glowing backgrounds */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 left-10 w-48 h-48 bg-cyan-200/10 rounded-full blur-2xl pointer-events-none animate-float" />
        <div className="absolute bottom-5 right-12 w-64 h-64 bg-teal-200/10 rounded-full blur-2xl pointer-events-none animate-float-delayed" />
        
        {/* Floating abstract 3D/2D shape decorations */}
        <div className="absolute top-20 right-[15%] w-16 h-16 border-[0.5px] border-[#004e60]/20 rounded-2xl bg-white/40 backdrop-blur-md shadow-lg flex items-center justify-center animate-float pointer-events-none">
          <Briefcase className="w-6 h-6 text-[#008081]/60" />
        </div>
        <div className="absolute bottom-10 left-[12%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-full bg-gradient-to-tr from-[#008081]/10 to-cyan-500/10 backdrop-blur-md shadow-sm animate-float-delayed pointer-events-none" />

        {/* Back link — left aligned */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 mb-6">
          <Link
            to="/careers"
            className="inline-flex items-center space-x-2 text-[#008081] hover:text-[#006667] font-semibold text-sm transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Careers</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#008081]" />
            <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase font-mono">Accepting Resumes</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Career{' '}
            <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
              Options
            </span>
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto mt-4" />
        </div>
      </section>

      {/* ── Current Openings ── */}
      <section className="relative py-8 pb-28 bg-white overflow-hidden">
        {/* Animated backgrounds */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
        <div className="absolute -bottom-20 left-10 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
          
          {/* Section heading */}
          <div className="flex items-center space-x-3 mb-10">
            <Briefcase className="w-5.5 h-5.5 text-[#008081]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Current <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Openings</span>
            </h2>
          </div>

          {/* Openings Empty State */}
          <div className="space-y-6">
            <div className="relative overflow-hidden bg-slate-50 border-[0.5px] border-[#004e60]/20 rounded-3xl p-8 lg:p-12 text-center hover:border-[#008081]/30 transition-all duration-300 shadow-sm">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 rounded-3xl pointer-events-none"></div>
              
              <div className="relative z-10 space-y-5 max-w-xl mx-auto">
                <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-500/20">
                  <Briefcase className="w-8 h-8 text-[#008081]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  No Active Openings
                </h3>
                <p className="text-slate-500 font-light text-sm sm:text-base leading-relaxed">
                  We don't have any active job openings at the moment. However, we are always eager to meet talented developers, UI/UX designers, and automation engineers.
                </p>
                <div className="pt-2">
                  <p className="text-slate-700 font-medium text-sm sm:text-base">
                    Please send your resume to{' '}
                    <a href="mailto:prasadikaai@gmail.com" className="text-[#008081] hover:underline font-semibold transition-colors duration-200">
                      prasadikaai@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <div className="bg-slate-50 border-[0.5px] border-[#004e60]/20 rounded-3xl p-8 lg:p-12 hover:border-[#008081]/30 transition-all duration-300">
              <p className="text-slate-900 font-bold text-lg mb-2">
                Don't see your role listed?
              </p>
              <p className="text-slate-600 font-light text-sm sm:text-base mb-6 max-w-xl mx-auto">
                We're always open to exceptional talent. Reach out and tell us what you bring to the table.
              </p>
              <a href="mailto:prasadikaai@gmail.com">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-300 hover:border-[#008081] hover:text-[#008081] bg-white text-slate-700 px-6 py-4.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 group shadow-sm text-sm"
                >
                  Contact Us
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareerOptionsPage;
