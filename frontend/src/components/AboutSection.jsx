import React from 'react';
import { Lightbulb, Target, Zap } from 'lucide-react';

export const AboutSection = () => {
  const highlights = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We push boundaries with cutting-edge AI technology and creative solutions that redefine industry standards.'
    },
    {
      icon: Target,
      title: 'Product-Led Thinking',
      description: 'Every solution we build is designed with user experience and real-world impact at the forefront.'
    },
    {
      icon: Zap,
      title: 'Real-World AI Impact',
      description: 'Our products deliver measurable results that transform businesses across multiple industries.'
    }
  ];

  return (
    <section id="about" className="relative py-16 lg:py-24 overflow-hidden bg-white text-slate-800">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            About <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">PRASADIKA AI</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Mission & Vision */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-8 lg:p-12 mb-12 hover:border-[#008081]/20 transition-all duration-300 shadow-sm">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h3 className="text-xl font-bold text-[#008081] mb-4 flex items-center space-x-2">
                  <span className="w-1.5 h-4 bg-[#008081] rounded"></span>
                  <span>Our Mission</span>
                </h3>
                <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                  To build original AI products and smart systems that solve real-world challenges, empowering businesses and individuals with intelligent, scalable solutions that drive meaningful transformation.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-cyan-600 mb-4 flex items-center space-x-2">
                  <span className="w-1.5 h-4 bg-cyan-500 rounded"></span>
                  <span>Our Vision</span>
                </h3>
                <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                  To be a global leader in AI innovation, creating next-generation products that shape the future of technology and transform how the world works, making AI accessible and impactful for everyone.
                </p>
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="text-center mb-16 space-y-6">
            <p className="text-base sm:text-lg lg:text-xl text-slate-700 font-light leading-relaxed">
              PRASADIKA AI is a visionary AI company focused on building original AI products, smart systems, and next-generation solutions. We don't just adapt technology—we create it from the ground up.
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 font-light leading-relaxed">
              Our team of talented engineers, designers, and AI researchers combines deep technical expertise with product-led thinking to deliver intelligent solutions that are scalable, reliable, and designed for real-world impact across industries.
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 font-light leading-relaxed">
              Founded with the belief that AI should be powerful yet accessible, we're committed to building products that not only leverage cutting-edge technology but also prioritize user experience, ethical AI practices, and sustainable innovation.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 hover:bg-white hover:border-[#008081]/30 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[#008081]" />
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
