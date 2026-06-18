import React from 'react';
import { Rocket, Users, Shield, TrendingUp, Layers, CheckCircle2 } from 'lucide-react';

export const WhyChooseUsSection = () => {
  const features = [
    {
      icon: Rocket,
      title: 'We Build Our Own AI Products',
      description: 'Original AI solutions developed in-house, not white-labeled or third-party integrations.',
      color: 'teal'
    },
    {
      icon: TrendingUp,
      title: 'Innovation-Driven Approach',
      description: 'Constantly pushing boundaries with latest AI research and cutting-edge technology.',
      color: 'teal'
    },
    {
      icon: Layers,
      title: 'Scalable & Future-Ready Solutions',
      description: 'Built to grow with your business and adapt to evolving technological landscapes.',
      color: 'teal'
    },
    {
      icon: Users,
      title: 'Strong Product Thinking',
      description: 'User-centric design and development that prioritizes real-world usability.',
      color: 'teal'
    },
    {
      icon: CheckCircle2,
      title: 'User-Focused Design',
      description: 'Intuitive interfaces and experiences that delight users and drive adoption.',
      color: 'teal'
    },
    {
      icon: Shield,
      title: 'Reliable & Intelligent Systems',
      description: 'Enterprise-grade reliability with intelligent automation and smart decision-making.',
      color: 'teal'
    }
  ];

  return (
    <section id="why-choose-us" className="relative py-16 lg:py-24 overflow-hidden bg-white text-slate-800">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none"></div>
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Choose <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">PRASADIKA AI</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          <p className="max-w-xl mx-auto text-base text-slate-500 font-light">
            We're not just another AI company. Here's what sets us apart.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-50 border border-slate-200/60 rounded-2xl p-6 lg:p-8 hover:bg-white hover:border-teal-500/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-[#008081]" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#008081] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-slate-50 border border-slate-200/65 rounded-3xl p-8 lg:p-12 shadow-sm max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
              Ready to transform your business with AI?
            </h3>
            <p className="text-slate-500 text-sm font-light leading-relaxed">
              Join forward-thinking companies that trust PRASADIKA AI to turn complexity into automation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
