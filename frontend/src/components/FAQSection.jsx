import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, HelpCircle, MessageSquare } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export const FAQSection = () => {
  const faqs = [
    {
      question: 'What does PRASADIKA AI do?',
      answer: 'PRASADIKA AI is a premium AI systems and automation company. We design and build intelligent automation systems, autonomous AI agents, data platforms, and custom AI products that help businesses work faster, smarter, and with more confidence.'
    },
    {
      question: 'What kind of AI systems do you build?',
      answer: 'We build a range of intelligent systems, including: 1. AI Automation Solutions (repetitive tasks, reporting, scheduling); 2. AI Agents & Assistants (context-aware agents that interact with APIs and tools); 3. Web Dev with AI (building custom websites, portals, and SaaS platforms integrated with smart AI capabilities); 4. Custom AI Products (AI-powered SaaS, MVPs, and internal portals).'
    },
    {
      question: 'Do you offer custom integrations with existing software?',
      answer: 'Yes. A core part of our service is connecting AI models and automated workflows with your existing business tools like CRMs, databases, email client APIs, calendars, WhatsApp Business, Slack, and document pipelines.'
    },
    {
      question: 'Which industries can use your systems?',
      answer: 'Our systems are adaptable to any sector experiencing digital complexity. We work with startups, service businesses, finance and consulting firms, education and training providers, retail operations, and internal business departments looking for operational leverage.'
    },
    {
      question: 'How can we contact your team?',
      answer: 'You can reach us through our contact form on this website, email us at prasadikaai@gmail.com, or call us at +91-93528 34013. Our team based in New Delhi, India is ready to discuss how our AI solutions can help build your AI advantage.'
    },
    {
      question: 'Are your AI systems secure and compliant?',
      answer: 'Absolutely. Security is central to our design. We build custom architectures with strict data isolation, API filtering, secure keys management, and detailed audit trails to ensure your business data is never exposed or used for public model training.'
    }
  ];

  return (
    <section id="faq" className="relative py-16 lg:py-24 bg-white text-slate-800 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating 2D/3D shapes */}
      <div className="absolute top-20 left-[10%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-xl bg-white/40 backdrop-blur-md shadow-md animate-float pointer-events-none flex items-center justify-center">
        <HelpCircle className="w-5 h-5 text-[#008081]/50" />
      </div>
      <div className="absolute bottom-20 right-[8%] w-16 h-16 border-[0.5px] border-[#004e60]/20 rounded-full bg-gradient-to-tr from-[#008081]/10 to-teal-400/5 backdrop-blur-sm animate-float-delayed pointer-events-none flex items-center justify-center">
        <Sparkles className="w-6 h-6 text-teal-600/60" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Questions</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          <p className="max-w-xl mx-auto text-base text-slate-500 font-light">
            Everything you need to know about PRASADIKA AI and our custom intelligent systems.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-slate-50 border-[0.5px] border-[#004e60]/20 rounded-2xl px-6 hover:border-[#004e60]/45 transition-all duration-300 data-[state=open]:border-[#004e60]/35 data-[state=open]:bg-white data-[state=open]:shadow-md data-[state=open]:shadow-teal-700/5"
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-bold text-slate-800 hover:text-[#008081] transition-colors duration-200 py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-500 font-light leading-relaxed pb-5 text-sm sm:text-base border-t border-slate-100/50 pt-3">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Additional Help */}
        <div className="mt-12 text-center space-y-2">
          <p className="text-slate-500 text-sm font-light">
            Still have questions?
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center space-x-1 text-[#008081] hover:text-[#006667] font-semibold text-sm transition-colors duration-200 group"
          >
            <span>Contact our team</span>
            <span className="inline-block group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
