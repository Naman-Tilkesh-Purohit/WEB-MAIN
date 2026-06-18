import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Sparkles, Rocket, Brain, Lightbulb, Target, Zap,
  Users, BookOpen, Heart, Shield, ArrowRight, CheckCircle2
} from 'lucide-react';
import { Button } from '../components/ui/button';

const CareersPage = () => {
  const whyUs = [
    {
      icon: Rocket,
      title: 'Work on Real AI Innovation',
      desc: 'At Prasadika AI, you will contribute to projects that go beyond theory. We focus on building practical, impactful AI solutions that can transform industries and everyday experiences.',
    },
    {
      icon: Brain,
      title: 'Research Meets Product',
      desc: 'We combine strong research thinking with real product execution. This gives you the opportunity to work on cutting-edge ideas while also helping bring them to life.',
    },
    {
      icon: Zap,
      title: 'Growth-Focused Environment',
      desc: 'We believe talented people grow faster when they are trusted with responsibility, encouraged to experiment, and supported in learning new skills.',
    },
    {
      icon: Lightbulb,
      title: 'Culture of Curiosity',
      desc: 'We value people who ask questions, challenge assumptions, and think differently. Innovation starts with curiosity, and we make space for that every day.',
    },
    {
      icon: Target,
      title: 'Build With Purpose',
      desc: 'Every line of code, every model, every design, and every idea should move toward creating something useful, responsible, and impactful.',
    },
  ];

  const roles = [
    'AI/ML Engineer', 'Graphic Designer Intern', 'AI Research Intern',
    'Software Developer', 'Backend Developer', 'Frontend Developer',
    'Product Designer', 'Data Scientist', 'Prompt Engineer',
    'Mobile App Developer', 'AI Product Intern',
  ];

  const qualities = [
    'Passionate about artificial intelligence and emerging technology',
    'Curious, creative, and driven to solve meaningful problems',
    'Eager to learn, grow, and take ownership',
    'Comfortable working in a fast-moving and evolving environment',
    'Strong collaborators with a builder mindset',
    'Interested in both innovation and execution',
  ];

  const values = [
    { icon: Sparkles, label: 'Innovation' },
    { icon: Target, label: 'Ownership' },
    { icon: BookOpen, label: 'Learning' },
    { icon: Users, label: 'Collaboration' },
    { icon: Shield, label: 'Integrity' },
    { icon: Brain, label: 'Long-term Thinking' },
    { icon: Heart, label: 'Responsible AI' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-16 lg:pt-36 bg-gradient-to-br from-white via-slate-50 to-teal-50/20 bg-grid-subtle overflow-hidden">
        {/* Animated Background blobs */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 left-10 w-36 h-36 bg-gradient-to-tr from-[#008081]/10 to-teal-400/5 rounded-full blur-2xl pointer-events-none animate-float" />
        
        {/* Floating 2D/3D shapes */}
        <div className="absolute top-24 right-[12%] w-12 h-12 border-[0.5px] border-[#004e60]/20 rounded-xl bg-white/40 backdrop-blur-md shadow-md animate-float-delayed pointer-events-none flex items-center justify-center">
          <Brain className="w-5 h-5 text-[#008081]/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#008081]" />
            <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase font-mono">Join Our Team</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Careers at{' '}
            <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
              Prasadika AI
            </span>
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-[#008081] font-light italic">
            Build the Future of AI With Us
          </p>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 font-light leading-relaxed">
            At Prasadika AI, we are building the next generation of intelligent solutions through AI development, innovation, and research.
          </p>
        </div>
      </section>

      {/* ── About / Vision ── */}
      <section className="relative py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-8 lg:p-12 hover:border-[#004e60]/45 transition-all duration-300 shadow-sm space-y-6">
            <p className="text-base sm:text-lg text-slate-700 font-light leading-relaxed">
              We believe artificial intelligence is not just a technology shift — it is a new way to solve real-world problems, improve human productivity, and create meaningful impact at scale. At Prasadika AI, we work on ideas, products, and research that aim to shape the future.
            </p>
            <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed">
              If you are passionate about AI, love solving hard problems, and want to build something meaningful, we would love to have you with us.
            </p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── Why Work Here ── */}
      <section className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden">
        {/* Grids and blobs */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none animate-pulse-soft"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Why Work at <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className="bg-white border-[0.5px] border-[#004e60]/20 rounded-2xl p-6 hover:border-[#004e60]/45 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-10 h-10 bg-teal-500/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#008081]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 font-light text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── Who We're Looking For ── */}
      <section className="relative py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Who We Are <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Looking For</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          </div>

          <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-8 lg:p-12 hover:border-[#004e60]/45 transition-all duration-300">
            <p className="text-slate-800 font-semibold mb-6 text-base sm:text-lg">We look for candidates who are:</p>
            <div className="space-y-4">
              {qualities.map((q, i) => (
                <div key={i} className="flex items-start space-x-3 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                  <p className="text-slate-600 font-light">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── Opportunities ── */}
      <section className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden">
        {/* Background blobs and grid */}
        <div className="absolute inset-0 bg-grid-subtle opacity-30 pointer-events-none"></div>
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Opportunities at <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto mb-6" />
            <p className="text-slate-600 font-light max-w-2xl mx-auto text-sm sm:text-base">
              Prasadika AI is open to working with talented individuals across different roles, such as:
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {roles.map((role, i) => (
              <div
                key={i}
                className="bg-white border-[0.5px] border-[#004e60]/20 rounded-2xl p-4 text-center hover:border-[#004e60]/40 hover:bg-teal-50/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <p className="text-slate-700 font-medium text-xs sm:text-sm">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── Life at Prasadika AI ── */}
      <section className="relative py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Life at <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Prasadika AI</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          </div>

          <div className="bg-slate-50 border-[0.5px] border-[#004e60]/25 rounded-3xl p-8 lg:p-12 mb-10 space-y-4 hover:border-[#004e60]/45 transition-all duration-300">
            <p className="text-slate-800 font-medium leading-relaxed text-base sm:text-lg">
              At Prasadika AI, we are creating a workplace where ambitious ideas, deep thinking, and practical execution come together.
            </p>
            <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
              We want our team to feel empowered to explore, build, test, fail, improve, and create. We believe the best innovation happens when talented people are given trust, freedom, and a strong shared vision.
            </p>
          </div>

          <h3 className="text-xl font-bold text-slate-900 text-center mb-8">What We Value</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <div
                key={i}
                className="group flex flex-col items-center space-y-3 bg-slate-50 border-[0.5px] border-[#004e60]/20 rounded-2xl p-5 hover:bg-white hover:border-[#004e60]/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 bg-teal-500/10 rounded-lg flex items-center justify-center">
                  <v.icon className="w-5 h-5 text-[#008081]" />
                </div>
                <p className="text-slate-700 font-semibold text-xs sm:text-sm text-center">{v.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── Students & Interns ── */}
      <section className="relative py-16 lg:py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Students &amp; <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Interns</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          </div>

          <div className="bg-white border-[0.5px] border-[#004e60]/25 rounded-3xl p-8 lg:p-12 space-y-5 hover:border-[#004e60]/45 transition-all duration-300">
            <p className="text-slate-800 font-medium leading-relaxed text-base sm:text-lg">
              We also welcome students, fresh graduates, and interns who want real exposure to AI development and research.
            </p>
            <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
              At Prasadika AI, interns are not treated as observers — they are encouraged to learn by building, contributing, and solving actual problems. If you are excited about AI and want hands-on experience, we would love to connect with you.
            </p>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-4xl mx-auto px-6"><div className="h-px bg-slate-200" /></div>

      {/* ── We're Hiring CTA ── */}
      <section className="relative py-20 lg:py-28 bg-[#008081] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-grid-subtle opacity-10 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            We're Hiring
          </h2>

          <p className="text-base sm:text-lg text-teal-50 font-light max-w-md mx-auto">
            Interested in joining Prasadika AI? Click Apply Now to view our open job applications.
          </p>

          <div className="pt-4">
            <Link to="/career-options">
              <Button
                size="lg"
                className="bg-white hover:bg-teal-50 text-[#008081] font-semibold px-10 py-5 text-sm rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 group"
              >
                Apply Now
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

export default CareersPage;
