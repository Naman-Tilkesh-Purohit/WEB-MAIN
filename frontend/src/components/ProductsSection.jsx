import React, { useState } from 'react';
import { Sparkles, Rocket, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

export const ProductsSection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a valid email address.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Awesome! You have been added to our private beta waitlist.');
      setIsSubmitted(true);
      setEmail('');
    } catch (err) {
      toast.error('Failed to join waitlist. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="products" className="relative py-24 lg:py-32 overflow-hidden bg-slate-50 text-slate-800 min-h-[80vh] flex items-center">
      {/* Background blobs and grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-40 pointer-events-none"></div>
      <div className="absolute top-10 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-soft"></div>
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating 2D/3D shapes for premium aesthetic */}
      <div className="absolute top-20 left-[15%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-xl bg-white/40 backdrop-blur-md shadow-md animate-float pointer-events-none flex items-center justify-center">
        <Rocket className="w-5 h-5 text-[#008081]/50" />
      </div>
      <div className="absolute bottom-20 right-[15%] w-16 h-16 border-[0.5px] border-[#004e60]/20 rounded-full bg-gradient-to-br from-white/30 to-[#008081]/15 backdrop-blur-sm animate-float-delayed pointer-events-none flex items-center justify-center">
        <Sparkles className="w-6 h-6 text-teal-600/60 animate-spin" style={{ animationDuration: '30s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 w-full">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Our <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Products</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          <p className="max-w-xl mx-auto text-base sm:text-lg text-slate-500 font-light leading-relaxed">
            Proprietary AI engines and intelligent platforms designed to translate operational complexity into clear business outcomes.
          </p>
        </div>

        {/* Coming Soon Content Card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-white border-[0.5px] border-[#004e60]/25 shadow-xl rounded-3xl p-8 lg:p-12 text-center overflow-hidden hover:border-[#008081]/35 transition-all duration-300">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 rounded-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
              {/* Pulsing Icon */}
              <div className="relative w-20 h-20 mx-auto">
                <div className="w-20 h-20 bg-teal-500/10 rounded-full flex items-center justify-center animate-pulse border border-teal-500/15">
                  <Rocket className="w-10 h-10 text-[#008081]" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#008081] rounded-full flex items-center justify-center shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              {/* Text Block */}
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Stay Tuned!
                </h3>
                <p className="text-lg text-[#008081] font-semibold">
                  We're bringing something remarkable
                </p>
                <p className="max-w-md mx-auto text-sm sm:text-base text-slate-500 font-light leading-relaxed">
                  Our team is busy building next-generation intelligent platforms and AI copilots designed to transform how business workflows execute. Exciting new products are coming soon.
                </p>
              </div>

              {/* Private Beta Waitlist Form */}
              <div className="border-t border-slate-100/70 pt-8 mt-4 space-y-4">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Join the Private Beta Waitlist</p>
                
                {isSubmitted ? (
                  <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex items-center justify-center space-x-3 max-w-md mx-auto">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                    <p className="text-teal-850 font-medium text-sm">You've been added! We will contact you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="bg-slate-50 border-slate-200 focus:border-[#008081] focus:ring-4 focus:ring-[#008081]/15 text-slate-850 placeholder:text-slate-400 rounded-xl h-11 shadow-sm text-sm"
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#008081] hover:bg-[#006667] text-white font-semibold px-6 rounded-xl h-11 transition-all duration-300 hover:scale-[1.02] shadow-md shadow-teal-700/10 group flex items-center justify-center"
                    >
                      <span>{isSubmitting ? 'Joining...' : 'Get Access'}</span>
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
