import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Zap,
  Bot,
  LineChart,
  Code,
  Network,
  Workflow,
  CheckCircle2,
  Users,
  TrendingUp,
  MessageSquare,
  Shield,
  Layers,
  Star,
  ArrowUpRight,
  FileText,
  MousePointerClick,
  Globe
} from 'lucide-react';

export const HomePage = () => {
  const location = useLocation();

  // Unique Visitor Experience State
  const [selectedGoal, setSelectedGoal] = useState('automate');
  const [showSplash, setShowSplash] = useState(() => {
    if (location.state?.showSplash) return true;
    if (typeof window === 'undefined') return true;
    return !window.__prasHomeSplashShown;
  });

  useEffect(() => {
    if (!showSplash) return undefined;

    if (typeof window !== 'undefined') {
      window.__prasHomeSplashShown = true;
    }

    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2400);

    return () => window.clearTimeout(splashTimer);
  }, [showSplash]);

  const visitorGoals = [
    { id: 'automate', label: 'Automate daily work' },
    { id: 'assistant', label: 'Build an AI assistant' },
    { id: 'operations', label: 'Improve business operations' },
    { id: 'data', label: 'Understand business data' },
    { id: 'product', label: 'Build an AI product' },
    { id: 'connect', label: 'Connect tools together' }
  ];

  const goalRecommendations = {
    automate: {
      title: 'Automate repetitive workflows',
      description: 'PRASADIKA can help you automate emails, reminders, reporting, scheduling, customer responses, and repetitive internal workflows.',
      benefit: 'Reduces human error and frees up to 15+ hours per employee every week.',
      points: ['Email & inbox categorization', 'Automated PDF/invoice extraction', 'Recurring report compilation']
    },
    assistant: {
      title: 'Build custom AI assistants',
      description: 'We construct intelligent assistants that understand your specific business context, interface with internal tools, and answer questions using your knowledge base.',
      benefit: 'Provides 24/7 instant support for internal teams or external customers.',
      points: ['Context-aware customer support bots', 'Internal knowledge base query systems', 'Voice and chat multichannel deployment']
    },
    operations: {
      title: 'Streamline operational flows',
      description: 'We redesign your operations by replacing legacy manual tasks with API integrations, AI evaluation models, and intelligent routing.',
      benefit: 'Speeds up processing times by up to 80% while keeping humans in the loop.',
      points: ['Smart document verification', 'Automated scheduling & dispatch', 'Ops workflow auditing & scaling']
    },
    data: {
      title: 'Deploy data analytics platforms',
      description: 'Convert scattered databases, sheets, and CSVs into clean dashboards, automated predictions, and anomaly detection engines.',
      benefit: 'Empowers executives to make strategic decisions backed by real-time intelligence.',
      points: ['Executive performance dashboards', 'Predictive sales & inventory modeling', 'Natural language "Ask-Your-Data" systems']
    },
    product: {
      title: 'Launch generative AI products',
      description: 'Turn your SaaS or MVP concept into reality. We handle model selection, database connection, user interfaces, and API integrations.',
      benefit: 'Accelerates time-to-market for AI products and internal tools.',
      points: ['Full-stack AI SaaS development', 'Interactive AI UI/UX design', 'Enterprise-grade security and model isolation']
    },
    connect: {
      title: 'Unify your software ecosystem',
      description: 'Integrate LLMs and custom databases with your existing software stack, including Slack, HubSpot, WhatsApp, Gmail, and Google Sheets.',
      benefit: 'Ensures data flows smoothly across platforms without manual copy-pasting.',
      points: ['Custom CRM & database pipelines', 'WhatsApp & Slack custom agent channels', 'Zapier/Make alternative native connections']
    }
  };

  const currentRec = goalRecommendations[selectedGoal];

  // How We Work steps
  const steps = [
    {
      num: '01',
      title: 'Understand',
      desc: 'We study your workflow, user journeys, problems, and business goals.'
    },
    {
      num: '02',
      title: 'Design',
      desc: 'We create the AI system architecture, user journey, and solution plan.'
    },
    {
      num: '03',
      title: 'Build',
      desc: 'We develop the backend, AI layer, automation flow, and custom interface.'
    },
    {
      num: '04',
      title: 'Integrate',
      desc: 'We connect the system with your tools, APIs, and business databases.'
    },
    {
      num: '05',
      title: 'Improve',
      desc: 'We test, refine, optimize performance, and scale the solution.'
    }
  ];

  // What We Build Cards
  const services = [
    {
      icon: Zap,
      title: 'AI Automation Solutions',
      desc: 'Automate repetitive workflows, reporting, communication, scheduling, and internal operations.'
    },
    {
      icon: Bot,
      title: 'AI Agents & Assistants',
      desc: 'Build assistants that understand instructions, plan steps, connect with tools, and complete tasks.'
    },
    {
      icon: Globe,
      title: 'Web Dev with AI',
      desc: 'Build modern, high-performance web applications, custom SaaS platforms, and digital portals supercharged with AI integrations.'
    },
    {
      icon: Code,
      title: 'Custom AI Product Development',
      desc: 'Build AI-powered MVPs, internal tools, SaaS products, and intelligent platforms.'
    },
    {
      icon: Network,
      title: 'AI Integration Services',
      desc: 'Connect AI with CRMs, databases, email, calendar, WhatsApp, websites, and business tools.'
    },
    {
      icon: Workflow,
      title: 'Process Optimization',
      desc: 'Redesign business workflows using automation, APIs, AI models, and smart system design.'
    }
  ];

  // What Becomes Possible
  const possibilities = [
    { title: 'One-command workflows', desc: 'Execute multi-step tasks across systems with a single input.' },
    { title: 'AI agents that act, not just chat', desc: 'Deploy systems capable of writing, scheduling, and updating databases.' },
    { title: 'Smart business copilots', desc: 'Assist team members with instant data lookups and draft creation.' },
    { title: 'Automated reporting', desc: 'Compile performance reviews, CSV sheets, and insights overnight.' },
    { title: 'Personalized customer journeys', desc: 'Adapt interactions and responses based on customer context.' },
    { title: 'Decision-support dashboards', desc: 'Present predictive analytics and flags to guide executive planning.' },
    { title: 'Human + AI collaboration', desc: 'Design workflows that balance automated speed with human oversight.' },
    { title: 'Connected business systems', desc: 'Link tools seamlessly so updates propagate instantly.' }
  ];

  // Why Choose Prasadika
  const reasons = [
    { title: 'Business-first thinking', desc: 'We focus on practical business outcomes, not just implementing AI because it is trendy.' },
    { title: 'Custom-built systems', desc: 'We do not sell pre-boxed templates. Your system is designed directly around your database and flows.' },
    { title: 'Human-centered design', desc: 'We prioritize clean interfaces and user experiences so your team actually enjoys using the software.' },
    { title: 'Scalable architecture', desc: 'We build systems using robust backend layers that grow with your company.' },
    { title: 'Secure & responsible AI', desc: 'We implement strong data isolation, security filters, and audit logs to keep your data protected.' },
    { title: 'Clear communication', desc: 'We believe in transparency, updates, and providing reliable support as your system scales.' }
  ];

  // Industries list
  const industries = [
    { icon: TrendingUp, title: 'Startups', desc: 'Launch AI MVPs, automate growth workflows, and move faster with lean teams.' },
    { icon: Users, title: 'Service Businesses', desc: 'Streamline client communication, scheduling, delivery, and reporting.' },
    { icon: Shield, title: 'Finance & Consulting', desc: 'Build secure dashboards, document intelligence, and decision-support systems.' },
    { icon: FileText, title: 'Education & Training', desc: 'Create learning assistants, content systems, and student support workflows.' },
    { icon: Layers, title: 'Retail & Operations', desc: 'Connect inventory, customer journeys, reporting, and back-office processes.' },
    { icon: Workflow, title: 'Internal Business Teams', desc: 'Automate recurring work across sales, HR, operations, and admin teams.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-teal-500/20 selection:text-[#008081] font-sans antialiased overflow-hidden">
      {showSplash && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#243137]">
          <div className="pras-splash">
            <div className="pras-splash-border"></div>
            <div className="pras-splash-content">
              <img src="/favicon.png" alt="PRASADIKA AI Logo" className="pras-splash-logo" />
              <div className="pras-splash-reveal">
                <span>PRASADIKA AI</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <Navbar />

      {/* ── 1. Hero Section ── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 bg-gradient-to-br from-white via-slate-50 to-teal-50/20 bg-grid-subtle">
        {/* Abstract 3D shape elements in CSS */}
        <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-teal-200/10 rounded-full blur-3xl animate-pulse-soft pointer-events-none"></div>
        <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-cyan-200/15 rounded-full blur-3xl animate-pulse-soft pointer-events-none" style={{ animationDelay: '3s' }}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#008081]" />
                <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase">
                  Building intelligent systems for the next generation of work
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                AI Systems That Turn{' '}
                <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
                  Possibilities
                </span>{' '}
                Into Real Business Outcomes
              </h1>

              {/* Subheading */}
              <p className="max-w-2xl text-lg sm:text-xl text-slate-600 font-light leading-relaxed">
                PRASADIKA designs intelligent automation systems, AI agents, data platforms, and custom AI products that help businesses work faster, smarter, and with more confidence.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/services">
                  <Button className="bg-[#008081] hover:bg-[#006667] text-white px-8 py-6 text-base rounded-full shadow-lg shadow-teal-700/15 hover:shadow-teal-700/25 transition-all duration-300 hover:scale-105 active:scale-95 group">
                    Explore Services
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="border-slate-300 hover:border-slate-400 text-slate-700 hover:bg-slate-50 px-8 py-6 text-base rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
                    Book a Consultation
                  </Button>
                </Link>
              </div>

              {/* Flow text */}
              <div className="flex items-center space-x-2 text-sm text-slate-500 font-medium pt-2">
                <span>From idea</span>
                <span className="text-teal-500">→</span>
                <span className="text-[#008081] font-semibold">intelligence</span>
                <span className="text-teal-500">→</span>
                <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent font-bold">action</span>
              </div>
            </div>

            {/* Right Visual (Abstract 3D CSS Environment with Centered Logo and Floating Nodes) */}
            <div className="lg:col-span-5 relative flex justify-center items-center h-[450px] lg:h-[500px] w-full">
              
              {/* Pearl/Teal Orb behind visuals */}
              <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-teal-200/30 to-cyan-200/20 blur-3xl opacity-85 animate-pulse-soft"></div>
              
              {/* SVG Orbit and Connection Lines (Drawn precisely to the position of each node card) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
                {/* Connection lines from center to nodes */}
                <line x1="50%" y1="50%" x2="18%" y2="18%" stroke="rgba(0, 78, 96, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="rgba(0, 78, 96, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="15%" y2="52%" stroke="rgba(0, 78, 96, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="25%" y2="82%" stroke="rgba(0, 78, 96, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="75%" y2="82%" stroke="rgba(0, 78, 96, 0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
                
                {/* Concentric Orbit Rings */}
                <circle cx="50%" cy="50%" r="90" fill="none" stroke="rgba(0, 78, 96, 0.08)" strokeWidth="1.5" />
                <circle cx="50%" cy="50%" r="150" fill="none" stroke="rgba(0, 78, 96, 0.05)" strokeWidth="1" strokeDasharray="6 6" />
                <circle cx="50%" cy="50%" r="200" fill="none" stroke="rgba(6, 182, 212, 0.03)" strokeWidth="1" />
              </svg>

              {/* Centered Main Logo with original background color circle (#004e60) */}
              <div className="relative z-10 w-40 h-40 sm:w-48 sm:h-48 rounded-full shadow-2xl shadow-teal-950/20 animate-float border-4 border-white flex items-center justify-center overflow-hidden bg-[#004e60] hover:scale-105 transition-transform duration-500">
                <img
                  src="/favicon.png"
                  alt="PRASADIKA AI Logo"
                  className="w-full h-full object-cover scale-[1.02]"
                />
              </div>

              {/* Premium Floating Node Cards */}
              
              {/* Node 1: AI Agent */}
              <div className="absolute top-[8%] left-[2%] z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl py-2.5 px-4 shadow-lg shadow-teal-900/5 flex items-center space-x-3 group/pill animate-float hover:border-[#004e60]/40 hover:shadow-[#004e60]/10 transition-all duration-300" style={{ animationDuration: '6s' }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#004e60]/10 to-[#004e60]/20 flex items-center justify-center shadow-inner group-hover/pill:scale-110 transition-transform">
                  <Bot className="w-4 h-4 text-[#004e60]" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-slate-800 tracking-tight leading-none">AI Agent</span>
                  <span className="block text-[8px] text-[#004e60] font-bold uppercase tracking-wider mt-0.5">Autonomous</span>
                </div>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

              {/* Node 2: Workflow Sync */}
              <div className="absolute top-[16%] right-[0%] z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl py-2.5 px-4 shadow-lg shadow-teal-900/5 flex items-center space-x-3 group/pill animate-float-delayed hover:border-[#004e60]/40 hover:shadow-[#004e60]/10 transition-all duration-300" style={{ animationDuration: '8s' }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#004e60]/10 to-[#004e60]/20 flex items-center justify-center shadow-inner group-hover/pill:scale-110 transition-transform">
                  <Workflow className="w-4 h-4 text-[#004e60]" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-slate-800 tracking-tight leading-none">Workflow Sync</span>
                  <span className="block text-[8px] text-[#004e60] font-bold uppercase tracking-wider mt-0.5">Automated</span>
                </div>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

              {/* Node 3: Data Insight */}
              <div className="absolute top-[48%] -translate-y-1/2 -left-[5%] z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl py-2.5 px-4 shadow-lg shadow-teal-900/5 flex items-center space-x-3 group/pill animate-float hover:border-[#004e60]/40 hover:shadow-[#004e60]/10 transition-all duration-300" style={{ animationDuration: '7.5s' }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#004e60]/10 to-[#004e60]/20 flex items-center justify-center shadow-inner group-hover/pill:scale-110 transition-transform">
                  <LineChart className="w-4 h-4 text-[#004e60]" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-slate-800 tracking-tight leading-none">Data Insight</span>
                  <span className="block text-[8px] text-[#004e60] font-bold uppercase tracking-wider mt-0.5">Analytics</span>
                </div>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

              {/* Node 4: Smart Assistant */}
              <div className="absolute bottom-[10%] left-[4%] z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl py-2.5 px-4 shadow-lg shadow-teal-900/5 flex items-center space-x-3 group/pill animate-float-delayed hover:border-[#004e60]/40 hover:shadow-[#004e60]/10 transition-all duration-300" style={{ animationDuration: '6.5s' }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#004e60]/10 to-[#004e60]/20 flex items-center justify-center shadow-inner group-hover/pill:scale-110 transition-transform">
                  <MessageSquare className="w-4 h-4 text-[#004e60]" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-slate-800 tracking-tight leading-none">Smart Assistant</span>
                  <span className="block text-[8px] text-[#004e60] font-bold uppercase tracking-wider mt-0.5">Interactive</span>
                </div>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

              {/* Node 5: Business Action */}
              <div className="absolute bottom-[10%] right-[3%] z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl py-2.5 px-4 shadow-lg shadow-teal-900/5 flex items-center space-x-3 group/pill animate-float hover:border-[#004e60]/40 hover:shadow-[#004e60]/10 transition-all duration-300" style={{ animationDuration: '8.5s' }}>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#004e60]/10 to-[#004e60]/20 flex items-center justify-center shadow-inner group-hover/pill:scale-110 transition-transform">
                  <Zap className="w-4 h-4 text-[#004e60]" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-bold text-slate-800 tracking-tight leading-none">Business Action</span>
                  <span className="block text-[8px] text-[#004e60] font-bold uppercase tracking-wider mt-0.5">Execution</span>
                </div>
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              </div>

            </div>

          </div>
        </div>
        <a
          href="#after-hero"
          aria-label="Scroll to next section"
          className="hero-scroll-cue absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#004e60] sm:flex"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#004e60]/70">Scroll</span>
          <span className="hero-scroll-mouse">
            <span className="hero-scroll-dot"></span>
          </span>
        </a>
      </section>

      {/* ── 2. Trust Strip ── */}
      <section id="after-hero" className="bg-slate-900 py-6 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-6 md:gap-8 text-center">
            <span className="text-slate-400 font-semibold tracking-wider text-xs uppercase">Mature Trust Points:</span>
            <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-[#008081]" />
              <span>AI Automation</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-[#008081]" />
              <span>Agentic Systems</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-[#008081]" />
              <span>Data Intelligence</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-[#008081]" />
              <span>Custom AI Products</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-medium text-sm sm:text-base">
              <CheckCircle2 className="w-4 h-4 text-[#008081]" />
              <span>Workflow Integration</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. What We Build / Services Section ── */}
      <section className="relative py-24 lg:py-32 bg-white">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#008081]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              What We Build
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">
              We design and construct digital systems powered by custom AI layers, tailored specifically to convert business complexity into clear outcomes.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-slate-50 border-2 border-[#00bfc1]/80 rounded-3xl p-[31px] shadow-[0_0_28px_rgba(0,191,193,0.32),0_18px_55px_rgba(0,128,129,0.18)] hover:bg-white hover:border-[#003a45]/80 transition-all duration-300 hover:shadow-xl hover:shadow-teal-700/5 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black group-hover:bg-teal-100 transition-colors">
                  <item.icon className="w-6 h-6 text-black group-hover:scale-105 transition-transform" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#008081] transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* View services CTA */}
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="link" className="text-[#008081] hover:text-[#006667] font-semibold group p-0 text-base">
                View all capabilities details
                <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* ── 4. Unique Visitor Experience Section ── */}
      <section className="relative py-24 lg:py-32 bg-slate-50 overflow-hidden">
        {/* Grids and blobs */}
        <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none"></div>
        <div className="absolute -bottom-24 right-1/4 w-[400px] h-[400px] bg-teal-100/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16 space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <MousePointerClick className="w-3.5 h-3.5 text-[#008081]" />
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Interactive Selector</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              A Website Experience That Understands Every Visitor
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-light">
              Instead of showing the same static experience to everyone, PRASADIKA helps visitors discover the right AI possibilities based on their goals.
            </p>
          </div>

          {/* Question title */}
          <h3 className="text-center text-lg font-bold text-slate-800 mb-6">
            What do you want AI to help you with?
          </h3>

          {/* Selector options buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 max-w-4xl mx-auto">
            {visitorGoals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={`px-5 py-3 rounded-full text-sm font-medium border transition-all duration-300 ${
                  selectedGoal === goal.id
                    ? 'bg-[#008081] text-white border-[#008081] shadow-lg shadow-teal-700/15'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {goal.label}
              </button>
            ))}
          </div>

          {/* Personalized recommendation card */}
          <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto relative hover:border-[#008081]/30 transition-colors duration-300">
            {/* Visual glow element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#008081]/10 to-transparent rounded-tr-3xl"></div>
            
            <div className="grid md:grid-cols-12 gap-8 items-start">
              
              {/* Left Column info */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#008081] uppercase tracking-widest block mb-2">
                    Selected Outcome
                  </span>
                  <h4 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {currentRec.title}
                  </h4>
                </div>
                <p className="text-slate-600 leading-relaxed font-light text-base">
                  {currentRec.description}
                </p>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-xs font-bold text-slate-800 block mb-1">Expected Benefit</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {currentRec.benefit}
                  </p>
                </div>
              </div>

              {/* Right Column checklist */}
              <div className="md:col-span-5 space-y-6">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block">
                  Implementation Highlights
                </span>
                <ul className="space-y-3.5">
                  {currentRec.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 font-light leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <Link to="/contact">
                    <Button className="bg-[#008081] hover:bg-[#006667] text-white px-6 py-5 text-sm rounded-full shadow-md transition-transform hover:scale-105 active:scale-95 group">
                      Get a Solution Plan
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── 5. New Generation Possibilities Section ── */}
      <section className="relative py-24 lg:py-32 bg-white">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Vision</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              What Becomes Possible With AI
            </h2>
            <p className="text-lg text-slate-600 font-light">
              Move beyond simple chatbots and discover how unified systems create new operating leverage.
            </p>
          </div>

          {/* Highly Visual Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {possibilities.map((pos, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border-2 border-[#00BFAE]/70 rounded-2xl p-[23px] hover:bg-[#004e60]/10 hover:border-[#004e60]/70 transition-all duration-300 hover:shadow-lg hover:shadow-teal-700/5"
              >
                <span className="text-teal-600 text-xs font-bold font-mono tracking-widest block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {pos.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  {pos.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* ── 7. How We Work Section ── */}
      <section className="relative py-24 lg:py-32 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-24 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              How We Work
            </h2>
            <p className="text-lg text-slate-600 font-light">
              A disciplined, engineering-focused workflow from initial mapping to continuous performance refinement.
            </p>
          </div>

          {/* Horizontal Timeline Steps */}
          <div className="relative">
            {/* Connector Line in Background */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 hidden lg:block z-0"></div>
            
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 lg:p-5 hover:bg-white hover:border-[#008081]/30 transition-all duration-300 hover:shadow-lg hover:shadow-teal-700/5 group text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 text-[#008081] flex items-center justify-center font-bold text-xs mx-auto mb-4 group-hover:bg-[#008081] group-hover:text-white group-hover:border-[#008081] transition-all duration-300">
                    {step.num}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── 8. Why Choose PRASADIKA Section ── */}
      <section className="relative py-24 lg:py-32 bg-slate-50 border-y border-slate-200/30 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-teal-100/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Our Difference</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Built for Businesses That Want More Than AI Hype
            </h2>
            <p className="text-lg text-slate-600 font-light">
              We design and construct digital systems with business maturity, not just quick demo scripts.
            </p>
          </div>

          {/* Grid Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {reasons.map((item, index) => (
              <div
                key={index}
                className="group bg-slate-50 border-2 border-[#00bfc1]/80 rounded-3xl p-[23px] lg:p-[31px] shadow-[0_0_16px_rgba(0,191,193,0.16),0_12px_34px_rgba(0,128,129,0.10)] hover:bg-white hover:border-[#003a45]/80 transition-all duration-300 hover:shadow-xl hover:shadow-teal-700/5 hover:-translate-y-1"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#008081]" />
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 9. Industries Section ── */}
      <section className="relative py-24 lg:py-32 bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="text-xs font-semibold text-[#008081] uppercase tracking-wider">Domain Expertise</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-lg text-slate-600 font-light">
              We adapt smart automation and data pipelines to different operational domains.
            </p>
          </div>

          {/* Industry Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {industries.map((industry, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl border-2 border-[#00BFAE]/70 bg-gradient-to-br from-white via-slate-50 to-teal-50/40 p-[23px] shadow-[0_18px_55px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#004e60]/70 hover:ring-2 hover:ring-[#004e60]/70 hover:bg-white hover:shadow-[0_24px_75px_rgba(0,128,129,0.12)]"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#008081]/8 transition-transform duration-300 group-hover:scale-125"></div>
                <div className="relative flex items-start gap-5">
                  <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-2xl border border-slate-400/70 bg-white text-[#008081] shadow-sm transition-all duration-300 group-hover:border-[#008081]/35 group-hover:bg-[#008081] group-hover:text-white">
                    <industry.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="mb-3 inline-flex rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 ring-1 ring-slate-200/70 transition-all duration-300 group-hover:ring-[#004e60]/70">
                      Sector 0{i + 1}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#008081]">
                      {industry.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-slate-600">
                      {industry.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 10. Final CTA Section ── */}
      <section className="relative py-24 lg:py-32 bg-[#008081] text-white overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-grid-subtle opacity-10 pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Ready to Build Your AI Advantage?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-teal-50 font-light leading-relaxed">
            Let’s explore how intelligent systems can simplify your work, improve your operations, and open new possibilities.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link to="/contact">
              <Button className="bg-white hover:bg-teal-50 text-[#008081] font-semibold px-8 py-6 text-base rounded-full shadow-xl shadow-teal-900/20 hover:scale-105 active:scale-95 transition-all duration-300">
                Book a Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
