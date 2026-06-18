import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Careers', path: '/careers' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  const servicesLinks = [
    { name: 'AI Automation Solutions', path: '/services#ai-automation' },
    { name: 'AI Agents & Assistants', path: '/services#ai-assistants' },
    { name: 'Web Dev with AI', path: '/services#web-dev-ai' },
    { name: 'Custom AI Development', path: '/services#generative-ai' },
    { name: 'AI Integration Services', path: '/services#agentic-ai' }
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/prasadika-ai-6ab75a383?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/PrasadikaAi', label: 'X (Twitter)' },
    { icon: Instagram, href: 'https://www.instagram.com/prasadikaai/', label: 'Instagram' }
  ];

  return (
    <footer className="relative bg-slate-900 border-t border-slate-800 overflow-hidden text-slate-300">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#008081]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src="/favicon.png"
                alt="PRASADIKA AI Logo"
                className="h-12 w-12 rounded-full"
              />
              <span className="text-xl font-semibold tracking-tight text-white">PRASADIKA AI</span>
            </div>
            <p className="text-slate-400 font-light leading-relaxed max-w-md text-sm">
              We design and build intelligent automation systems, autonomous AI agents, data platforms, and custom AI products that help businesses work faster, smarter, and with more confidence.
            </p>
            <div className="space-y-3 text-sm">
              <a href="mailto:prasadikaai@gmail.com" className="flex items-center space-x-3 text-slate-400 hover:text-teal-400 transition-colors duration-200 group">
                <Mail className="w-4 h-4" />
                <span className="font-light">prasadikaai@gmail.com</span>
              </a>
              <a href="tel:+919352834013" className="flex items-center space-x-3 text-slate-400 hover:text-teal-400 transition-colors duration-200 group">
                <Phone className="w-4 h-4" />
                <span className="font-light">+91-93528 34013</span>
              </a>
              <div className="flex items-center space-x-3 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span className="font-light">New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium text-sm tracking-wider uppercase mb-6">Company</h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-teal-400 font-light transition-colors duration-200 flex items-center group"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-medium text-sm tracking-wider uppercase mb-6">Capabilities</h3>
            <ul className="space-y-3 text-sm">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-teal-400 font-light transition-colors duration-200 flex items-center group"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-medium text-sm tracking-wider uppercase mb-6">Connect</h3>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800/80 border border-slate-700 rounded-full flex items-center justify-center hover:bg-[#008081]/15 hover:border-teal-500/50 transition-all duration-300 hover:scale-105 group"
                >
                  <social.icon className="w-4 h-4 text-slate-400 group-hover:text-teal-400 transition-colors duration-200" />
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Reach out to build custom intelligent workflows, internal platforms, or consult on your next AI product.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-xs text-slate-500">
            <p className="font-light">
              © {currentYear} PRASADIKA AI. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="hover:text-teal-400 font-light transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-teal-400 font-light transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
