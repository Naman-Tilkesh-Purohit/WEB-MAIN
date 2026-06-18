import React, { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { getOpeningBySlug, slugify } from '../data/openings';
import { apiUrl } from '../lib/api';
import {
  ArrowLeft, Send, Sparkles, Briefcase, UploadCloud, CheckCircle2, X, FileText
} from 'lucide-react';
import { toast } from 'sonner';

const JobApplicationPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const job = getOpeningBySlug(slug);

  const [formData, setFormData] = useState({
    name: '',
    college: '',
    email: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  // 404 fallback
  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center px-6">
        <Navbar />
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 mt-32">Opening Not Found</h1>
        <p className="text-slate-600 font-light mb-8">This job posting doesn't exist or may have been removed.</p>
        <Link to="/career-options">
          <Button className="bg-[#008081] hover:bg-[#006667] text-white px-8 py-5 rounded-full shadow-lg">
            View All Openings
          </Button>
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFile = (file) => {
    if (!file) return;
    const allowed = ['application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(file.type)) {
      toast.error('Please upload a PDF or Word document (.pdf, .doc, .docx)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be under 5 MB');
      return;
    }
    setResumeFile(file);
  };

  const handleFileInput = (e) => handleFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const removeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.college || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!resumeFile) {
      toast.error('Please upload your resume or CV');
      return;
    }

    setIsSubmitting(true);
    try {
      // Convert resume file to Base64 so Apps Script can save it to Google Drive
      const toBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload  = () => resolve(reader.result.split(',')[1]); // strip data:...;base64,
          reader.onerror = reject;
        });

      const resumeBase64 = await toBase64(resumeFile);

      const payload = {
        role:         job.title,
        name:         formData.name,
        college:      formData.college,
        email:        formData.email,
        resumeBase64: resumeBase64,
        resumeName:   resumeFile.name,
        resumeMime:   resumeFile.type,
      };

      const res = await fetch(apiUrl('/api/applications'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      toast.success("Application submitted! We'll be in touch soon 🎉");
      setFormData({ name: '', college: '', email: '' });
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong. Please try again or email us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-12 lg:pt-36 bg-gradient-to-br from-white via-slate-50 to-teal-50/20 bg-grid-subtle">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 mb-6">
          {/* Back link */}
          <Link
            to="/career-options"
            className="inline-flex items-center space-x-2 text-[#008081] hover:text-[#006667] font-semibold text-sm transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Career Options</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 space-y-4">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-500/5 border border-teal-500/15 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#008081]" />
            <span className="text-xs font-semibold text-[#008081] tracking-wide uppercase font-mono">Accepting Applications</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Apply for{' '}
            <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">
              {job.title}
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-[#008081] to-cyan-500" />

          {/* Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-teal-50 border border-teal-100 rounded-full text-xs text-[#008081] font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{job.type}</span>
            </span>
            <span className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-xs text-slate-600 font-medium">
              {job.domain}
            </span>
          </div>

          {/* Description card */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-3xl p-6 sm:p-8 hover:border-[#008081]/25 transition-all duration-300">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <span className="w-1.5 h-4 rounded bg-[#008081]"></span>
              <span>About This Role</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 font-light leading-relaxed">
              {job.description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Application Form ── */}
      <section className="relative py-12 pb-28 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Apply for this <span className="bg-gradient-to-r from-[#008081] to-cyan-600 bg-clip-text text-transparent">Position</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#008081] to-cyan-500 mx-auto" />
          </div>

          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-10 hover:border-[#008081]/20 transition-all duration-300 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Position (auto-filled, read-only) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Applying For
                </label>
                <div className="flex items-center bg-white border border-slate-200 rounded-xl h-12 px-4 shadow-sm select-none">
                  <Briefcase className="w-4 h-4 text-[#008081] mr-3 flex-shrink-0" />
                  <span className="text-[#008081] font-semibold text-sm">{job.title}</span>
                  <span className="ml-auto text-[10px] text-slate-400 uppercase tracking-widest font-bold">Auto-filled</span>
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name <span className="text-teal-600">*</span>
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="bg-white border-slate-200 focus:border-[#008081] focus:ring-1 focus:ring-[#008081] text-slate-800 placeholder:text-slate-400 rounded-xl h-12 shadow-sm text-sm"
                  required
                />
              </div>

              {/* College */}
              <div>
                <label htmlFor="college" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  College / University <span className="text-teal-600">*</span>
                </label>
                <Input
                  id="college"
                  name="college"
                  type="text"
                  value={formData.college}
                  onChange={handleChange}
                  placeholder="Your college or university name"
                  className="bg-white border-slate-200 focus:border-[#008081] focus:ring-1 focus:ring-[#008081] text-slate-800 placeholder:text-slate-400 rounded-xl h-12 shadow-sm text-sm"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Email Address <span className="text-teal-600">*</span>
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="bg-white border-slate-200 focus:border-[#008081] focus:ring-1 focus:ring-[#008081] text-slate-800 placeholder:text-slate-400 rounded-xl h-12 shadow-sm text-sm"
                  required
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Resume / CV <span className="text-teal-600">*</span>
                  <span className="ml-2 text-slate-400 lowercase font-light">(PDF, DOC, DOCX — max 5 MB)</span>
                </label>

                {resumeFile ? (
                  /* File preview */
                  <div className="flex items-center justify-between bg-teal-50 border border-teal-100 rounded-2xl px-5 py-4 shadow-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#008081]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-[#008081]" />
                      </div>
                      <div>
                        <p className="text-slate-800 font-semibold text-sm truncate max-w-xs">{resumeFile.name}</p>
                        <p className="text-slate-400 text-xs">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="text-slate-400 hover:text-red-500 transition-colors duration-200 p-1.5 rounded-full hover:bg-red-50"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  /* Drop zone */
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl px-6 py-10 cursor-pointer transition-all duration-300 ${
                      isDragging
                        ? 'border-[#008081] bg-teal-50/30 scale-[1.005]'
                        : 'border-slate-200 bg-white hover:border-[#008081]/50 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center">
                      <UploadCloud className="w-6 h-6 text-[#008081]" />
                    </div>
                    <div className="text-center space-y-1">
                      <p className="text-slate-700 font-semibold text-sm">
                        Drop your file here, or{' '}
                        <span className="text-[#008081] hover:underline transition-colors">browse</span>
                      </p>
                      <p className="text-slate-400 text-xs font-light">PDF, DOC, DOCX supported up to 5MB</p>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#008081] hover:bg-[#006667] text-white font-semibold py-6 rounded-full transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-teal-700/15 group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                {!isSubmitting && (
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                )}
                {isSubmitting && (
                  <span className="ml-2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                )}
              </Button>

            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JobApplicationPage;
