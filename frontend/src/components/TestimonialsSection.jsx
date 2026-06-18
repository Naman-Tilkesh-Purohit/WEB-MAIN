import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      company: 'TechVision Solutions',
      feedback: 'PRASADIKA AI\'s AI products have revolutionized our operations. Their Vision AI solution increased our efficiency by 40% within the first quarter. The technical support team is exceptional and their commitment to our success is unmatched. We\'ve seen remarkable improvements in accuracy and cost savings.',
      avatar: 'RK',
      industry: 'Manufacturing'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Innovation',
      company: 'Digital Dynamics Inc.',
      feedback: 'Working with PRASADIKA AI has been transformative for our organization. Their AI Assist platform streamlined our workflows and reduced manual processing time by 60%. The team\'s expertise in AI implementation is truly world-class. They understood our needs and delivered beyond expectations.',
      avatar: 'SC',
      industry: 'Technology'
    },
    {
      name: 'Amit Patel',
      role: 'Chief Technology Officer',
      company: 'DataFlow Analytics',
      feedback: 'PRASADIKA AI Insights gave us the competitive edge we desperately needed. The platform\'s forecasting accuracy is remarkable - 95% precision in our Q4 predictions. Real-time analytics have transformed how we make strategic decisions. This is the future of business intelligence.',
      avatar: 'AP',
      industry: 'Finance'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Product Director',
      company: 'VoiceTech International',
      feedback: 'The conversational AI from PRASADIKA AI Voice has elevated our customer experience to unprecedented heights. Natural, intelligent responses and incredibly reliable performance. Our customer satisfaction scores increased by 35% after implementation. Truly revolutionary technology.',
      avatar: 'MR',
      industry: 'Customer Service'
    },
    {
      name: 'Priya Sharma',
      role: 'Founder & CEO',
      company: 'SmartOps AI',
      feedback: 'PRASADIKA AI doesn\'t just deliver products—they deliver transformative solutions. Their innovation-first approach and commitment to excellence make them our trusted AI partner. We\'ve scaled our operations 3x with their technology, and the ROI has been phenomenal.',
      avatar: 'PS',
      industry: 'Logistics'
    },
    {
      name: 'James Wilson',
      role: 'VP of Engineering',
      company: 'CloudScale Systems',
      feedback: 'The integration process was seamless, and the results were immediate. PRASADIKA AI\'s AI solutions are enterprise-grade with incredible scalability. Their APIs are well-documented and their support team is always available. We processed 2M+ transactions in the first month alone.',
      avatar: 'JW',
      industry: 'Cloud Services'
    },
    {
      name: 'Elena Martinez',
      role: 'Director of Operations',
      company: 'MedTech Innovations',
      feedback: 'As a healthcare technology company, we needed AI solutions that are not only powerful but also ethical and reliable. PRASADIKA AI delivered on all fronts. Their Vision AI has improved our diagnostic accuracy by 28% and reduced processing time significantly.',
      avatar: 'EM',
      industry: 'Healthcare'
    },
    {
      name: 'David Kim',
      role: 'Chief Data Officer',
      company: 'RetailNext Analytics',
      feedback: 'PRASADIKA AI Insights transformed how we understand our customers. The predictive analytics are incredibly accurate, helping us optimize inventory and reduce waste by 45%. The platform pays for itself within months. Best investment we\'ve made in years.',
      avatar: 'DK',
      industry: 'Retail'
    },
    {
      name: 'Aisha Mohammed',
      role: 'Innovation Lead',
      company: 'FutureBank Digital',
      feedback: 'Security and accuracy are paramount in banking, and PRASADIKA AI understands this perfectly. Their AI products integrate seamlessly with our existing systems while maintaining the highest security standards. Fraud detection improved by 67% in just 3 months.',
      avatar: 'AM',
      industry: 'Banking'
    },
    {
      name: 'Thomas Anderson',
      role: 'CTO',
      company: 'EduTech Global',
      feedback: 'PRASADIKA AI\'s AI Assist has revolutionized personalized learning for our 500K+ students. The natural language processing is remarkably accurate, and the system learns and adapts brilliantly. Student engagement increased by 52%. This is education technology done right.',
      avatar: 'TA',
      industry: 'Education'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden bg-slate-50/50 bg-grid-subtle">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 scroll-animate-fade-up">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-slate-900 mb-6">
            Client <span className="bg-gradient-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent font-medium">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-teal-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-lg lg:text-xl text-slate-600 font-light">
            Hear from our satisfied clients and partners across 20+ countries and multiple industries
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative glass-panel rounded-2xl p-10 lg:p-14 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-900/5 hover:-translate-y-1">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-10 w-14 h-14 bg-gradient-to-br from-teal-50 to-teal-100/50 border border-teal-200/30 rounded-full flex items-center justify-center shadow-md shadow-teal-900/5">
              <Quote className="w-6 h-6 text-teal-600 fill-teal-600/10" />
            </div>

            {/* Content */}
            <div className="pt-6">
              <p className="text-xl lg:text-2xl text-slate-800 font-light leading-relaxed mb-8 min-h-[160px]">
                "{currentTestimonial.feedback}"
              </p>

              {/* Author Info */}
              <div className="flex items-start justify-between flex-wrap gap-6 border-t border-slate-200/50 pt-8">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-600 to-teal-800 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-teal-900/10">
                    <span className="text-white font-normal text-lg">{currentTestimonial.avatar}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">{currentTestimonial.name}</h4>
                    <p className="text-slate-500 font-light text-sm">{currentTestimonial.role}</p>
                    <p className="text-teal-700 font-medium text-sm">{currentTestimonial.company}</p>
                  </div>
                </div>
                <div className="inline-block px-4 py-1.5 bg-teal-50 border border-teal-100 rounded-full">
                  <span className="text-teal-800 text-xs font-medium uppercase tracking-wider">{currentTestimonial.industry}</span>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-slate-200/50">
              <Button
                onClick={prevTestimonial}
                variant="ghost"
                className="text-slate-600 hover:text-teal-700 hover:bg-teal-50 rounded-lg group transition-colors duration-200"
              >
                <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform duration-300" />
                Previous
              </Button>

              {/* Dots Indicator */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'w-8 bg-gradient-to-r from-teal-600 to-teal-500' 
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={nextTestimonial}
                variant="ghost"
                className="text-slate-600 hover:text-teal-700 hover:bg-teal-50 rounded-lg group transition-colors duration-200"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
