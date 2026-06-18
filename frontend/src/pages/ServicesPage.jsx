import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Sparkles, Bot, Cpu, Brain, ArrowRight, CheckCircle2,
  Zap, Network, MessageSquare, Layers, Code2, Globe,
  BarChart3, Shield, Workflow, Settings, Cog, LineChart, PieChart
} from 'lucide-react';
import { Button } from '../components/ui/button';

/* ─── Service Data ─────────────────────────────────────── */
const services = [
  {
    id: 'ai-automation',
    icon: Cog,
    accentIcon: Settings,
    tag: 'AI Automation Solutions',
    tagline: 'Streamline Operations With Intelligent Automation',
    headline: 'AI Automation Solutions',
    description:
      'We build intelligent automation systems that go beyond traditional rule-based workflows. Our AI automation solutions combine the power of machine learning, natural language processing, and agentic reasoning to automate complex, multi-step business processes end-to-end — reducing manual effort, eliminating bottlenecks, and accelerating execution across your entire organisation.',
    detail:
      'From automating repetitive back-office tasks to orchestrating cross-platform workflows involving APIs, databases, third-party tools, and communication channels, we design automation pipelines that are context-aware, adaptive, and built for scale. Whether you need intelligent document processing, automated data pipelines, self-healing IT workflows, or AI-driven scheduling and dispatch, we engineer solutions that learn from data, handle exceptions gracefully, and continuously improve over time.',
    capabilities: [
      'End-to-end business process automation',
      'Intelligent document processing & extraction',
      'API orchestration & system integration',
      'AI-powered scheduling & resource allocation',
      'Self-healing workflows & exception handling',
      'Real-time monitoring & adaptive optimization',
    ],
    useCases: ['Operations Automation', 'Document Processing', 'Data Pipelines', 'IT Workflow Automation'],
    gradient: 'from-teal-50 to-cyan-50/50',
    border: 'border-slate-200',
    hoverBorder: 'hover:border-teal-500/30',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-[#008081]',
    tagColor: 'text-[#008081] bg-teal-50 border-teal-100',
  },
  {
    id: 'ai-assistants',
    icon: MessageSquare,
    accentIcon: Bot,
    tag: 'AI Assistants & Assistants',
    tagline: 'Intelligent Conversations, Real Outcomes',
    headline: 'AI Agents & Assistants',
    description:
      'We design and develop intelligent AI assistants that go beyond scripted chatbots — assistants that understand context, handle complex queries, maintain conversation history, and deliver genuinely useful responses. Our AI assistants are built to represent your brand, serve your users, and integrate seamlessly into your product ecosystem across web, mobile, and messaging platforms.',
    detail:
      'From customer-facing support bots to internal knowledge assistants, productivity tools, and domain-specific experts, we build assistants that are tailored to your specific use case. We handle everything from backend AI architecture and conversation design to API integration, voice support, multilingual capabilities, and continuous improvement based on user feedback and real interactions.',
    capabilities: [
      'Context-aware conversational AI',
      'Knowledge base integration & Q&A',
      'Multilingual & voice-enabled assistants',
      'CRM, ERP & third-party integrations',
      'Feedback loops & continuous learning',
      'Custom personality & brand alignment',
    ],
    useCases: ['Customer Support', 'Internal Helpdesk', 'Sales Enablement', 'Productivity Tools'],
    gradient: 'from-cyan-50 to-teal-50/50',
    border: 'border-slate-200',
    hoverBorder: 'hover:border-teal-500/30',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-600',
    tagColor: 'text-cyan-700 bg-cyan-50 border-cyan-100',
  },
  {
    id: 'web-dev-ai',
    icon: Globe,
    accentIcon: Code2,
    tag: 'Web Dev with AI',
    tagline: 'Modern, High-Performance Web Applications Supercharged with AI',
    headline: 'Web Dev with AI',
    description:
      'We design and build premium, lightning-fast web applications integrated with custom AI capabilities. From user-facing marketing websites and interactive web platforms to complex internal tools and SaaS applications, we leverage modern frontend technologies and smart AI features to create web experiences that are not only beautiful but also context-aware and deeply interactive.',
    detail:
      'Our Web Dev with AI services combine top-tier frontend craftsmanship (React, Tailwind CSS, high-fidelity micro-animations, glassmorphism) with intelligent backend integration. We build responsive, accessible, and SEO-optimized web products. By integrating large language models, agentic logic, semantic search, and real-time database syncing, we turn static pages into dynamic, responsive environments that understand and adapt to your users in real time.',
    capabilities: [
      'Custom full-stack web application development',
      'AI integration (LLMs, vector search, embeddings)',
      'Responsive, mobile-first design with Tailwind CSS',
      'Premium glassmorphic UIs & micro-animations',
      'SEO optimization & performance auditing (LCP, INP)',
      'Secure database & API connection design',
    ],
    useCases: ['SaaS Products', 'Interactive Web Apps', 'Intelligent Portals', 'E-commerce & Custom Platforms'],
    gradient: 'from-blue-50 to-cyan-50/50',
    border: 'border-slate-200',
    hoverBorder: 'hover:border-teal-500/30',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-[#008081]',
    tagColor: 'text-teal-700 bg-teal-50 border-teal-100',
  },
  {
    id: 'generative-ai',
    icon: Brain,
    accentIcon: Cpu,
    tag: 'Custom AI Product Development',
    tagline: 'Intelligent Content, Code & Creativity',
    headline: 'Custom AI Product Development',
    description:
      'We build powerful generative AI applications that unlock new capabilities across text, code, images, audio, and structured data. Leveraging state-of-the-art large language models, multimodal AI systems, and custom-trained models, we help organisations move from experimenting with AI to deploying it at the heart of their products and operations.',
    detail:
      'Our generative AI services cover the full spectrum — from prompt engineering and fine-tuning to building production-grade AI pipelines integrated into your existing systems. We help you adopt the right models, design effective generation strategies, ensure output quality and safety, and scale your AI capabilities in a way that is practical, cost-efficient, and built for long-term growth.',
    capabilities: [
      'LLM integration & fine-tuning',
      'Multimodal AI (text, image, audio)',
      'Custom prompt engineering & optimization',
      'AI content generation pipelines',
      'Summarization & information extraction',
      'Code generation & developer tools',
    ],
    useCases: ['Content Generation', 'Data Extraction', 'Code Assistance', 'AI-Powered Products'],
    gradient: 'from-violet-50 to-purple-50/50',
    border: 'border-slate-200',
    hoverBorder: 'hover:border-teal-500/30',
    iconBg: 'bg-violet-500/10',
    iconColor: 'text-violet-600',
    tagColor: 'text-violet-700 bg-violet-50 border-violet-100',
  },
  {
    id: 'agentic-ai',
    icon: Network,
    accentIcon: Workflow,
    tag: 'AI Integration & Process Optimization',
    tagline: 'Autonomous Systems That Think & Act',
    headline: 'AI Integration Services & Process Optimization',
    description:
      'We design and build autonomous AI agents that can perceive, reason, plan, and act — going far beyond simple automation. Our agentic AI solutions are capable of executing complex multi-step tasks, making decisions independently, adapting to changing conditions, and collaborating with other agents to complete end-to-end workflows without constant human intervention.',
    detail:
      'Whether you need an agent that manages business processes, coordinates information across platforms, monitors and responds to real-time events, or executes research and reporting pipelines, we engineer custom agentic systems tailored to your objectives. We work with leading agent frameworks, tool-use patterns, memory architectures, and orchestration layers to create agents that are reliable, scalable, and aligned with your operational needs.',
    capabilities: [
      'Multi-agent orchestration & coordination',
      'Tool-use and function-calling agents',
      'Long-horizon task planning & execution',
      'Retrieval-Augmented Generation (RAG) pipelines',
      'Real-time event-driven agent loops',
      'Custom memory & context management',
    ],
    useCases: ['Process Automation', 'Research Agents', 'Decision Support', 'Workflow Integration'],
    gradient: 'from-teal-50 to-cyan-50/50',
    border: 'border-slate-200',
    hoverBorder: 'hover:border-teal-500/30',
    iconBg: 'bg-teal-500/10',
    iconColor: 'text-[#008081]',
    tagColor: 'text-[#008081] bg-teal-50 border-teal-100',
  }
];

/* ─── Why Choose Us ────────────────────────────────────── */
const reasons = [
  { icon: Zap, title: 'Research-Driven Execution', desc: 'We combine deep AI research thinking with practical product execution — so every solution we build is both innovative and production-ready.' },
  { icon: Layers, title: 'End-to-End Delivery', desc: 'From architecture design and model selection to integration, deployment, and iteration — we own the full delivery cycle.' },
  { icon: Code2, title: 'Custom-Built for You', desc: 'No generic templates. Every AI system we build is designed specifically around your use case, data, and business goals.' },
  { icon: Shield, title: 'Responsible AI First', desc: 'We build with safety, fairness, and transparency in mind — ensuring your AI systems are trustworthy and aligned with your values.' },
  { icon: Globe, title: 'Scalable by Design', desc: 'Our solutions are architected to grow with you — from prototype to production to enterprise-scale without rebuilding from scratch.' },
  { icon: BarChart3, title: 'Measurable Impact', desc: 'We focus on outcomes that matter — efficiency gains, cost savings, revenue growth, and user satisfaction you can actually measure.' },
];

/* ─── Component ────────────────────────────────────────── */
const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-16 lg:pt-36 bg-gradient-to-br from-white via-slate-50 to-teal-50/20 bg-grid-subtle overflow-hidden">
        {/* Animated Background blobs */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-36 h-36 bg-gradient-to-tr from-[#008081]/10 to-teal-400/5 rounded-full blur-2xl pointer-events-none animate-float" />
        <div className="absolute bottom-5 left-12 w-48 h-48 bg-teal-200/10 rounded-full blur-2xl pointer-events-none animate-float-delayed" />
        
        {/* Floating abstract 3D/2D shapes */}
        <div className="absolute top-24 left-[10%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-xl bg-white/40 backdrop-blur-md shadow-md animate-float pointer-events-none flex items-center justify-center">
          <Layers className="w-5 h-5 text-[#008081]/60" />
        </div>
        <div className="absolute bottom-16 right-[12%] w-16 h-16 border-[0.5px] border-[#004e60]/20 rounded-full bg-gradient-to-br from-white/30 to-[#008081]/10 backdrop-blur-md shadow-md animate-float-delayed pointer-events-none flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-cyan-600/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#008081]" />
            <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase">What We Build</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Our{' '}
            <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />

          <p className="text-xl md:text-2xl text-[#008081] font-light italic">
            Turning Advanced AI Into Real-World Solutions
          </p>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 font-light leading-relaxed">
            At Prasadika AI, we specialise in building intelligent, autonomous, and conversational AI systems that
            transform how businesses operate, create, and serve their users. We don't just consult on AI — we build it.
          </p>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      {/* ── Services Loop ── */}
      <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
        {/* Grids and blobs */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-teal-100/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-100/15 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-40 right-[8%] w-10 h-10 border-[0.5px] border-[#004e60]/20 rounded-lg bg-slate-50/50 backdrop-blur-sm animate-float-delayed pointer-events-none" />
        <div className="absolute bottom-40 left-[5%] w-14 h-14 border-[0.5px] border-[#004e60]/25 rounded-2xl bg-white/30 backdrop-blur-md animate-float pointer-events-none flex items-center justify-center shadow-sm">
          <Code2 className="w-6 h-6 text-[#008081]/50" />
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-16 lg:space-y-20 relative z-10">
          {services.map((svc, index) => (
            <div
              key={svc.id}
              id={svc.id}
              className={`group bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-8 lg:p-12 transition-all duration-300 hover:bg-white hover:border-[#004e60]/45 hover:shadow-xl hover:shadow-teal-700/5`}
            >
              {/* Top row */}
              <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-8 mb-8">
                {/* Icon */}
                <div className={`flex-shrink-0 w-16 h-16 ${svc.iconBg} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                  <svc.icon className={`w-8 h-8 ${svc.iconColor}`} />
                </div>

                {/* Heading block */}
                <div className="flex-1 space-y-3">
                  <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border ${svc.tagColor}`}>
                    <svc.accentIcon className="w-3.5 h-3.5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">{svc.tag}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{svc.headline}</h2>
                  <p className="text-base text-slate-500 font-light italic">{svc.tagline}</p>
                  <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">{svc.description}</p>
                </div>
              </div>

              {/* Detail */}
              <p className="text-slate-600 font-light leading-relaxed mb-8 text-sm sm:text-base border-t border-slate-100 pt-6">
                {svc.detail}
              </p>

              {/* Capabilities + Use Cases */}
              <div className="grid md:grid-cols-2 gap-8 pt-2">
                {/* Capabilities */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-1.5 h-4 rounded-full bg-[#008081]" />
                    <span>Core Capabilities</span>
                  </h3>
                  <div className="space-y-2.5">
                    {svc.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start space-x-3 text-sm">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-teal-600" />
                        <p className="text-slate-600 font-light">{cap}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Use Cases */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-1.5 h-4 rounded-full bg-cyan-500" />
                    <span>Common Use Cases</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {svc.useCases.map((uc, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 bg-white border-[0.5px] border-[#004e60]/20 rounded-xl text-xs font-medium text-slate-700 shadow-sm hover:border-[#004e60]/40 transition-colors duration-200"
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      {/* ── Why Prasadika AI ── */}
      <section className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden">
        {/* Grids and blobs */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-teal-100/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-100/10 rounded-full blur-2xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Why{' '}
              <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
                Prasadika AI
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto mb-6" />
            <p className="text-slate-600 font-light max-w-2xl mx-auto text-base">
              We are not just an AI service provider — we are a product-thinking, research-driven team that builds AI the right way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="bg-white border-[0.5px] border-[#004e60]/20 rounded-2xl p-6 hover:border-[#004e60]/45 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-10 h-10 bg-teal-500/10 rounded-lg flex items-center justify-center mb-4">
                  <r.icon className="w-5 h-5 text-[#008081]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{r.title}</h3>
                <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      {/* ── CTA ── */}
      <section className="relative py-20 lg:py-28 bg-[#008081] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-grid-subtle opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-teal-50 font-light leading-relaxed max-w-xl mx-auto">
            Tell us about your challenge and let's build something remarkable together.
          </p>

          <div className="pt-4">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-white hover:bg-teal-50 text-[#008081] font-semibold px-8 py-5 text-sm rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 group"
              >
                Talk to Us
                <ArrowRight className="ml-2 w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
