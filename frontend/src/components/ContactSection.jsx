import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Instagram, Sparkles, Bot, Globe, CheckCircle2, Activity } from 'lucide-react';
import { toast } from 'sonner';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [projectType, setProjectType] = useState('AI Automation');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    { id: 'automation', label: 'AI Automation' },
    { id: 'agents', label: 'AI Agents' },
    { id: 'webdev', label: 'Web Dev with AI' },
    { id: 'saas', label: 'Custom SaaS' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      ...formData,
      projectType: projectType
    };

    try {
      // Submit to Google Apps Script
      await fetch('https://script.google.com/macros/s/AKfycbzdB42_VBHOf20xkBdgp1EMr9dHXZt-mVRSqYh8DIudtLFTDSfuCUMdOKATawGrFjmyCw/exec', {
        method: 'POST',
        mode: 'no-cors', // Important for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      // With no-cors mode, we assume success if no error is thrown
      toast.success('Thank you! Your inquiry has been sent successfully. We will contact you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
      setProjectType('AI Automation');
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Sorry, there was an error submitting your message. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'prasadikaai@gmail.com',
      href: 'mailto:prasadikaai@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-93528 34013',
      href: 'tel:+919352834013'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'New Delhi, India',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/prasadika-ai/'
    },
    {
      icon: Twitter,
      label: 'X (Twitter)',
      href: 'https://x.com/PrasadikaAi'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/prasadikaai/'
    }
  ];

  return (
    <section id="contact" className="relative py-16 lg:py-24 bg-white text-slate-800 overflow-hidden">
      {/* Background blobs and grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating 2D/3D shapes */}
      <div className="absolute top-24 right-[10%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-xl bg-white/40 backdrop-blur-md shadow-md animate-float pointer-events-none flex items-center justify-center">
        <Bot className="w-5 h-5 text-[#008081]/50" />
      </div>
      <div className="absolute bottom-24 left-[8%] w-16 h-16 border-[0.5px] border-[#004e60]/20 rounded-full bg-gradient-to-tr from-[#008081]/10 to-teal-400/5 backdrop-blur-sm animate-float-delayed pointer-events-none flex items-center justify-center">
        <Sparkles className="w-6 h-6 text-teal-600/60 animate-spin" style={{ animationDuration: '25s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm mb-2">
            <Globe className="w-3.5 h-3.5 text-[#008081]" />
            <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase font-mono">Connect With Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Let's Build the Future <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">with AI</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-500 font-light leading-relaxed">
            Get in touch with our team to discuss how PRASADIKA AI can transform your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Contact Form Container */}
          <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-6 sm:p-10 hover:border-[#008081]/35 transition-all duration-300 shadow-sm space-y-8">
            
            {/* Interactive Category Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                What are you looking to build? *
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setProjectType(cat.label)}
                    className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-300 ${
                      projectType === cat.label
                        ? 'bg-[#008081] text-white shadow-md shadow-teal-700/10'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-[#008081]/40'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="bg-white border-slate-200 focus:border-[#008081] focus:ring-4 focus:ring-[#008081]/15 text-slate-850 placeholder:text-slate-400 rounded-xl h-11 shadow-sm text-sm transition-all duration-200"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="bg-white border-slate-200 focus:border-[#008081] focus:ring-4 focus:ring-[#008081]/15 text-slate-850 placeholder:text-slate-400 rounded-xl h-11 shadow-sm text-sm transition-all duration-200"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="company" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="bg-white border-slate-200 focus:border-[#008081] focus:ring-4 focus:ring-[#008081]/15 text-slate-850 placeholder:text-slate-400 rounded-xl h-11 shadow-sm text-sm transition-all duration-200"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project challenges, data stack, and goals..."
                  rows={5}
                  className="bg-white border-slate-200 focus:border-[#008081] focus:ring-4 focus:ring-[#008081]/15 text-slate-850 placeholder:text-slate-400 rounded-xl resize-none shadow-sm text-sm p-4 transition-all duration-200"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#008081] hover:bg-[#006667] text-white font-semibold py-6 rounded-xl transition-all duration-300 hover:scale-[1.01] hover:shadow-lg shadow-teal-700/10 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm"
              >
                {isSubmitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                <Send className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </form>
          </div>

          {/* Contact Information & Interactive Node Map */}
          <div className="space-y-8">
            
            {/* Live Operational Status Panel */}
            <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-6 sm:p-8 hover:border-[#008081]/35 transition-all duration-300 shadow-sm space-y-4">
              <div className="flex items-center space-x-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Operational Status</h3>
              </div>
              <p className="text-slate-650 text-sm font-light leading-relaxed">
                Operating live from <strong>New Delhi, India (GMT +5:30)</strong>. Current average response time for new inquiries is <strong>under 2 hours</strong>.
              </p>
            </div>

            {/* Standard Info Details */}
            <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-6 sm:p-10 hover:border-[#008081]/35 transition-all duration-300 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center space-x-2">
                <span className="w-1.5 h-4 rounded bg-[#008081]"></span>
                <span>Contact Details</span>
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start space-x-4 group">
                    <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <info.icon className="w-5 h-5 text-[#008081]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="text-base sm:text-lg font-semibold text-slate-800 hover:text-[#008081] transition-colors duration-200">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-base sm:text-lg font-semibold text-slate-800">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links Panel */}
            <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-6 sm:p-10 hover:border-[#008081]/35 transition-all duration-300 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <span className="w-1.5 h-4 rounded bg-[#008081]"></span>
                <span>Connect Online</span>
              </h3>
              <p className="text-slate-500 text-sm font-light mb-6">
                Follow PRASADIKA AI for updates, insights, and system design showcases.
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-teal-50 hover:border-teal-500/50 transition-all duration-300 hover:scale-115 group shadow-sm"
                  >
                    <social.icon className="w-4.5 h-4.5 text-slate-400 group-hover:text-[#008081] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
