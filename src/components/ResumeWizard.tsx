import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ResumeData, exampleResumeData } from '../types';
import { ChevronRight, ChevronLeft, Check, Loader2, Sparkles, Plus, Trash2, X, Building, MapPin, Calendar, Briefcase, GraduationCap, Link as LinkIcon, Mail, Phone, User, UploadCloud, ChevronDown } from 'lucide-react';
import { extractTextFromPDF, extractTextFromDocx, parseTextToResumeData } from '../lib/extractor';
import rsmLogo from '../assets/images/rsm_maker_logo_1783511943369.jpg';

interface Props {
  data: ResumeData;
  setData: (data: ResumeData) => void;
  onComplete: () => void;
}

export default function ResumeWizard({ data, setData, onComplete, }: Props) {
  const [step, setStep] = useState(0);
  const [selectedOptional, setSelectedOptional] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState('');
  const [skillError, setSkillError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);
    try {
      let text = '';
      if (file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(file);
      } else if (file.name.endsWith('.docx')) {
        text = await extractTextFromDocx(file);
      } else if (file.name.endsWith('.json')) {
        const textData = await file.text();
        const parsed = JSON.parse(textData);
        setData(parsed);
        onComplete();
        setIsExtracting(false);
        return;
      }
      
      const extractedData = parseTextToResumeData(text);
      setData(extractedData);
      setStep(1); // Jump to step 1 to review
    } catch (err) {
      alert('Failed to parse file. Please try another or continue manually.');
    }
    setIsExtracting(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const updateExperience = (field: keyof typeof data.experiences[0], value: string) => {
    const newExp = [...data.experiences];
    newExp[0] = { ...newExp[0], [field]: value };
    setData({ ...data, experiences: newExp });
  };

  const updateEducation = (field: keyof typeof data.educations[0], value: string) => {
    const newEdu = [...data.educations];
    newEdu[0] = { ...newEdu[0], [field]: value };
    setData({ ...data, educations: newEdu });
  };

  useEffect(() => {
    if (step === 16) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [step, onComplete]);

  const handleNext = () => {
    let next = step + 1;
    while (next < 16) {
      if (next === 9 && !selectedOptional.includes('gpa')) { next++; continue; }
      if (next === 10 && !selectedOptional.includes('certifications')) { next++; continue; }
      if (next === 11 && !selectedOptional.includes('projects')) { next++; continue; }
      if (next === 12 && !selectedOptional.includes('languages')) { next++; continue; }
      if (next === 13 && !selectedOptional.includes('hobbies')) { next++; continue; }
      if (next === 14 && !selectedOptional.includes('references')) { next++; continue; }
      if (next === 15 && !selectedOptional.includes('awards')) { next++; continue; }
      break;
    }
    setStep(next);
  };

  const handleBack = () => {
    let prev = step - 1;
    while (prev > 8) {
      if (prev === 15 && !selectedOptional.includes('awards')) { prev--; continue; }
      if (prev === 14 && !selectedOptional.includes('references')) { prev--; continue; }
      if (prev === 13 && !selectedOptional.includes('hobbies')) { prev--; continue; }
      if (prev === 12 && !selectedOptional.includes('languages')) { prev--; continue; }
      if (prev === 11 && !selectedOptional.includes('projects')) { prev--; continue; }
      if (prev === 10 && !selectedOptional.includes('certifications')) { prev--; continue; }
      if (prev === 9 && !selectedOptional.includes('gpa')) { prev--; continue; }
      break;
    }
    setStep(Math.max(0, prev));
  };

  const getStepProgressText = () => {
    if (step === 0 || step === 8 || step === 16) return null;
    if (step <= 7) {
      return `Step 0${step} / 07`;
    } else {
      const optIndex = selectedOptional.filter(opt => {
        if (opt === 'gpa' && step >= 9) return true;
        if (opt === 'certifications' && step >= 10) return true;
        if (opt === 'projects' && step >= 11) return true;
        if (opt === 'languages' && step >= 12) return true;
        if (opt === 'hobbies' && step >= 13) return true;
        if (opt === 'references' && step >= 14) return true;
        if (opt === 'awards' && step >= 15) return true;
        return false;
      }).length;
      return `Step 0${optIndex} / 0${selectedOptional.length}`;
    }
  };

  const getPercentage = () => {
    if (step === 0 || step === 8 || step === 16) return null;
    if (step <= 7) {
      return `${Math.round((step / 7) * 100)}%`;
    } else {
      const optIndex = selectedOptional.filter(opt => {
        if (opt === 'gpa' && step >= 9) return true;
        if (opt === 'certifications' && step >= 10) return true;
        if (opt === 'projects' && step >= 11) return true;
        if (opt === 'languages' && step >= 12) return true;
        if (opt === 'hobbies' && step >= 13) return true;
        if (opt === 'references' && step >= 14) return true;
        if (opt === 'awards' && step >= 15) return true;
        return false;
      }).length;
      return `${Math.round((optIndex / selectedOptional.length) * 100)}%`;
    }
  };

  const InputWrapper = ({ children, label, icon: Icon }: { children: React.ReactNode, label: string, icon?: any }) => (
    <div className="space-y-2 group">
      <label className="text-[11px] uppercase tracking-[0.2em] text-app-text font-semibold flex items-center gap-2 group-focus-within:text-app-title transition-colors">
        {Icon && <Icon size={12} />} {label}
      </label>
      <div className="relative">
        {children}
      </div>
    </div>
  );

  const steps = [
    // 0
    <div key="start" className="flex flex-col items-center text-center space-y-8 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl mb-4 overflow-hidden border border-white/20"
      >
        <img src={rsmLogo} alt="RSM Maker Logo" className="w-full h-full object-cover" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
        className="text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-app-title"
      >
        RSM<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Maker</span>
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg md:text-xl text-app-text max-w-lg font-light leading-relaxed"
      >
        The enterprise standard for professional documentation. Construct your portfolio with precision.
      </motion.p>
      
      <div className="flex flex-col gap-4 mt-8 w-full max-w-md">
        <motion.label 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="w-full cursor-pointer group flex flex-col items-center justify-center border-2 border-dashed border-indigo-500/30 bg-indigo-500/5 hover:bg-indigo-500/10 hover:border-indigo-500/50 rounded-2xl p-6 transition-all"
        >
          {isExtracting ? (
            <div className="flex items-center gap-3 text-app-accent">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="font-semibold text-sm">Extracting data...</span>
            </div>
          ) : (
            <>
              <UploadCloud className="w-8 h-8 text-app-accent mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-app-title font-semibold mb-1">Import from Document</span>
              <span className="text-xs text-app-text">Supports PDF, DOCX, JSON</span>
            </>
          )}
          <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.docx,.json" onChange={handleFileUpload} disabled={isExtracting} />
        </motion.label>

        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <motion.button 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onComplete}
            className="flex-1 bg-app-card border border-app-border text-app-title px-6 py-4 rounded-xl font-medium text-sm hover:bg-app-hover transition-colors"
          >
            Skip Wizard
          </motion.button>
          <motion.button 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="flex-1 bg-white text-black px-6 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors shadow-xl shadow-white/10"
          >
            Commence <ChevronRight size={18} />
          </motion.button>
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          onClick={() => {
            setData(exampleResumeData);
            onComplete();
          }}
          className="text-app-accent/70 text-xs font-medium hover:text-indigo-300 transition-colors flex items-center justify-center gap-1.5 py-2"
        >
          <Sparkles size={14} /> Populate with sample data
        </motion.button>
      </div>
    </div>,

    // 1
    <div key="name" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Identity Formulation</h2>
        <p className="text-app-text text-sm">Please provide your primary professional identifier.</p>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Full Name" icon={User}>
          <input 
            autoFocus 
            type="text" 
            value={data.fullName} 
            onChange={e => setData({...data, fullName: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && data.fullName && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium text-lg placeholder:text-slate-600" 
            placeholder="John Doe"
          />
        </InputWrapper>
      </div>
      <div className="flex justify-end mt-10 pt-6 border-t border-app-border">
        <button disabled={!data.fullName} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 2
    <div key="dob" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Demographic Details</h2>
        <p className="text-app-text text-sm">Enter your date of birth or age (optional format).</p>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Date of Birth" icon={Calendar}>
          <input 
            autoFocus 
            type="text" 
            placeholder="e.g. October 1995"
            value={data.dob} 
            onChange={e => setData({...data, dob: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && data.dob && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium text-lg placeholder:text-slate-600" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.dob} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 3
    <div key="contact" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Communication Channels</h2>
        <p className="text-app-text text-sm">How prospective employers can reach you.</p>
      </div>
      <div className="space-y-5">
        <InputWrapper label="Email Address" icon={Mail}>
          <input type="email" value={data.email} onChange={e => setData({...data, email: e.target.value})} className="w-full bg-app-input border border-app-border rounded-xl px-4 py-3.5 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
        </InputWrapper>
        <InputWrapper label="Phone Number" icon={Phone}>
          <input type="tel" value={data.phone} onChange={e => setData({...data, phone: e.target.value})} className="w-full bg-app-input border border-app-border rounded-xl px-4 py-3.5 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
        </InputWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <InputWrapper label="City, Country" icon={MapPin}>
            <input type="text" value={data.location} onChange={e => setData({...data, location: e.target.value})} className="w-full bg-app-input border border-app-border rounded-xl px-4 py-3.5 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
          </InputWrapper>
          <InputWrapper label="LinkedIn URL" icon={LinkIcon}>
            <input type="text" value={data.linkedIn} onChange={e => setData({...data, linkedIn: e.target.value})} onKeyDown={e => e.key === 'Enter' && data.email && handleNext()} className="w-full bg-app-input border border-app-border rounded-xl px-4 py-3.5 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
          </InputWrapper>
        </div>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.email} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 4
    <div key="summary" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Executive Summary</h2>
        <p className="text-app-text text-sm">A brief statement outlining your professional trajectory.</p>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Summary Statement">
          <textarea 
            rows={5}
            autoFocus 
            value={data.summary} 
            onChange={e => setData({...data, summary: e.target.value})} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium resize-none leading-relaxed" 
            placeholder="Highly driven professional with..."
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.summary} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 5
    <div key="exp" className="flex flex-col w-full max-w-2xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="flex justify-between items-end mb-8 border-b border-app-border pb-6">
        <div>
          <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-2">Professional Experience</h2>
          <p className="text-app-text text-sm">Document your career progression.</p>
        </div>
        <button 
          onClick={() => setData({
            ...data,
            experiences: [...data.experiences, { id: Math.random().toString(), jobTitle: '', company: '', jobLocation: '', jobDates: '', experienceDesc: '' }]
          })}
          className="text-app-accent hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all border border-indigo-500/20"
        >
          <Plus size={14} /> Add Role
        </button>
      </div>
      
      <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 scrollbar-hide">
        {data.experiences.map((exp, index) => (
          <div key={exp.id} className="p-6 bg-black/30 border border-app-border rounded-2xl relative group/card hover:border-white/20 transition-colors">
            {data.experiences.length > 1 && (
              <button 
                onClick={() => setData({ ...data, experiences: data.experiences.filter(e => e.id !== exp.id) })}
                className="absolute top-6 right-6 text-app-text hover:text-red-400 transition-colors bg-app-card p-2 rounded-md"
              >
                <Trash2 size={16} />
              </button>
            )}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-indigo-500/20 text-app-accent flex items-center justify-center text-xs font-bold border border-indigo-500/30">
                {index + 1}
              </div>
              <div className="text-xs text-app-text font-semibold uppercase tracking-widest">Position Record</div>
            </div>
            
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputWrapper label="Job Title" icon={Briefcase}>
                  <input type="text" value={exp.jobTitle} onChange={e => {
                    const newExps = [...data.experiences];
                    newExps[index].jobTitle = e.target.value;
                    setData({...data, experiences: newExps});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
                <InputWrapper label="Company Name" icon={Building}>
                  <input type="text" value={exp.company} onChange={e => {
                    const newExps = [...data.experiences];
                    newExps[index].company = e.target.value;
                    setData({...data, experiences: newExps});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputWrapper label="Dates" icon={Calendar}>
                  <input type="text" placeholder="2021 - Present" value={exp.jobDates} onChange={e => {
                    const newExps = [...data.experiences];
                    newExps[index].jobDates = e.target.value;
                    setData({...data, experiences: newExps});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
                <InputWrapper label="Location" icon={MapPin}>
                  <input type="text" value={exp.jobLocation} onChange={e => {
                    const newExps = [...data.experiences];
                    newExps[index].jobLocation = e.target.value;
                    setData({...data, experiences: newExps});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
              </div>
              <InputWrapper label="Key Responsibilities">
                <textarea rows={4} value={exp.experienceDesc} onChange={e => {
                  const newExps = [...data.experiences];
                  newExps[index].experienceDesc = e.target.value;
                  setData({...data, experiences: newExps});
                }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium resize-none leading-relaxed" />
              </InputWrapper>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.experiences[0]?.jobTitle} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 6
    <div key="edu" className="flex flex-col w-full max-w-2xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="flex justify-between items-end mb-8 border-b border-app-border pb-6">
        <div>
          <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-2">Academic Credentials</h2>
          <p className="text-app-text text-sm">Where did you study?</p>
        </div>
        <button 
          onClick={() => setData({
            ...data,
            educations: [...data.educations, { id: Math.random().toString(), degree: '', major: '', university: '', gradDate: '', gpa: '' }]
          })}
          className="text-app-accent hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all border border-indigo-500/20"
        >
          <Plus size={14} /> Add Education
        </button>
      </div>

      <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 scrollbar-hide">
        {data.educations.map((edu, index) => (
          <div key={edu.id} className="p-6 bg-black/30 border border-app-border rounded-2xl relative group/card hover:border-white/20 transition-colors">
            {data.educations.length > 1 && (
              <button 
                onClick={() => setData({ ...data, educations: data.educations.filter(e => e.id !== edu.id) })}
                className="absolute top-6 right-6 text-app-text hover:text-red-400 transition-colors bg-app-card p-2 rounded-md"
              >
                <Trash2 size={16} />
              </button>
            )}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-indigo-500/20 text-app-accent flex items-center justify-center text-xs font-bold border border-indigo-500/30">
                {index + 1}
              </div>
              <div className="text-xs text-app-text font-semibold uppercase tracking-widest">Education Record</div>
            </div>
            
            <div className="space-y-5">
              <InputWrapper label="Institution / University" icon={Building}>
                <input type="text" value={edu.university} onChange={e => {
                  const newEdus = [...data.educations];
                  newEdus[index].university = e.target.value;
                  setData({...data, educations: newEdus});
                }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
              </InputWrapper>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputWrapper label="Degree" icon={GraduationCap}>
                  <input type="text" placeholder="B.S., Master's" value={edu.degree} onChange={e => {
                    const newEdus = [...data.educations];
                    newEdus[index].degree = e.target.value;
                    setData({...data, educations: newEdus});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
                <InputWrapper label="Field of Study">
                  <input type="text" placeholder="Computer Science" value={edu.major} onChange={e => {
                    const newEdus = [...data.educations];
                    newEdus[index].major = e.target.value;
                    setData({...data, educations: newEdus});
                  }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
                </InputWrapper>
              </div>
              <InputWrapper label="Graduation Date" icon={Calendar}>
                <input type="text" value={edu.gradDate} onChange={e => {
                  const newEdus = [...data.educations];
                  newEdus[index].gradDate = e.target.value;
                  setData({...data, educations: newEdus});
                }} className="w-full bg-black/50 border border-app-border rounded-xl px-4 py-3 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" />
              </InputWrapper>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.educations[0]?.university} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Continue <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 7
    <div key="skills" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Core Competencies</h2>
        <p className="text-app-text text-sm">Add your primary professional skills.</p>
      </div>
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {data.skills.split(',').map(s => s.trim()).filter(Boolean).map((skill, index) => (
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              key={index} 
              className="px-3 py-1.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium rounded-lg flex items-center gap-2"
            >
              {skill}
              <button 
                onClick={() => {
                  const existingSkills = data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
                  existingSkills.splice(index, 1);
                  setData({ ...data, skills: existingSkills.join(', ') });
                }} 
                className="hover:text-app-title hover:bg-indigo-500/30 rounded p-0.5 transition-colors"
              >
                <X size={14} />
              </button>
            </motion.span>
          ))}
        </div>

        <InputWrapper label="Add a Skill">
          <div className="flex gap-3">
            <input 
              autoFocus 
              type="text"
              placeholder="e.g. React, Strategic Planning..."
              value={currentSkill} 
              onChange={e => {
                setCurrentSkill(e.target.value);
                setSkillError('');
              }}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const trimmed = currentSkill.trim();
                  if (!trimmed) {
                    setSkillError('Skill cannot be empty');
                    return;
                  }
                  const existingSkills = data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
                  if (existingSkills.some(s => s.toLowerCase() === trimmed.toLowerCase())) {
                    setSkillError('This skill has already been added');
                    return;
                  }
                  existingSkills.push(trimmed);
                  setData({ ...data, skills: existingSkills.join(', ') });
                  setCurrentSkill('');
                  setSkillError('');
                }
              }}
              className={`flex-1 bg-app-input border ${skillError ? 'border-red-500/50' : 'border-app-border'} rounded-xl px-4 py-3.5 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium`}
            />
            <button 
              onClick={(e) => {
                e.preventDefault();
                const trimmed = currentSkill.trim();
                if (!trimmed) return;
                const existingSkills = data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : [];
                if (existingSkills.some(s => s.toLowerCase() === trimmed.toLowerCase())) return;
                existingSkills.push(trimmed);
                setData({ ...data, skills: existingSkills.join(', ') });
                setCurrentSkill('');
              }}
              className="bg-app-accent/20 text-app-accent border border-indigo-500/30 px-6 rounded-xl font-semibold text-sm hover:bg-app-accent hover:text-app-title transition-colors shrink-0"
            >
              Add
            </button>
          </div>
          <AnimatePresence>
            {skillError && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-red-400 text-xs font-medium mt-2 absolute -bottom-6 left-0"
              >
                {skillError}
              </motion.p>
            )}
          </AnimatePresence>
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-12 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button disabled={!data.skills} onClick={handleNext} className="disabled:opacity-50 disabled:cursor-not-allowed bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          Review & Finalize <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 8 Checkpoint (Menu)
    <div key="checkpoint" className="flex flex-col items-center w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20 mb-6 border border-green-400/20">
        <Check className="text-app-title w-8 h-8" />
      </div>
      <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight text-center mb-3">Core Profile Complete</h2>
      <p className="text-base text-app-text text-center leading-relaxed font-light">Select any supplementary sections you wish to include, or proceed to final generation.</p>
      
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
        {[
          { id: 'gpa', label: 'Academic GPA' },
          { id: 'certifications', label: 'Certifications' },
          { id: 'projects', label: 'Projects' },
          { id: 'languages', label: 'Languages' },
          { id: 'hobbies', label: 'Interests' },
          { id: 'references', label: 'References' },
          { id: 'awards', label: 'Awards' }
        ].map(opt => (
          <label key={opt.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer group ${selectedOptional.includes(opt.id) ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-black/30 border-app-border hover:border-app-border'}`}>
            <span className={`text-sm font-medium transition-colors ${selectedOptional.includes(opt.id) ? 'text-indigo-300' : 'text-app-text'}`}>{opt.label}</span>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${selectedOptional.includes(opt.id) ? 'bg-indigo-500' : 'bg-slate-700'}`}>
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${selectedOptional.includes(opt.id) ? 'translate-x-4' : 'translate-x-0'}`} />
            </div>
            <input 
              type="checkbox" 
              className="hidden" 
              checked={selectedOptional.includes(opt.id)}
              onChange={(e) => {
                if (e.target.checked) setSelectedOptional([...selectedOptional, opt.id]);
                else setSelectedOptional(selectedOptional.filter(id => id !== opt.id));
              }}
            />
          </label>
        ))}
      </div>

      <div className="flex flex-col w-full gap-4 mt-10 pt-8 border-t border-app-border">
        {selectedOptional.length > 0 && (
          <button onClick={handleNext} className="bg-indigo-500/10 text-app-accent border border-indigo-500/20 w-full py-4 rounded-xl font-semibold text-sm hover:bg-indigo-500/20 hover:text-indigo-300 transition-all">
            Configure Selected Sections ({selectedOptional.length})
          </button>
        )}
        <button onClick={() => setStep(16)} className="w-full py-4 rounded-xl font-bold text-sm transition-all bg-white text-black hover:bg-slate-200 shadow-xl shadow-white/10 flex items-center justify-center gap-2">
          Generate Final Document <ChevronRight size={18} />
        </button>
      </div>
    </div>,

    // 9 Optional GPA
    <div key="gpa" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Academic Performance</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="GPA or Grades">
          <input 
            autoFocus 
            type="text" 
            placeholder="e.g. 3.8/4.0 or First Class Honors"
            value={data.educations[0]?.gpa || ''} 
            onChange={e => updateEducation('gpa', e.target.value)} 
            onKeyDown={e => e.key === 'Enter' && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 10 Optional Certs
    <div key="certs" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Certifications</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Certifications List">
          <input 
            autoFocus
            type="text" 
            placeholder="e.g. AWS Certified Developer"
            value={data.certifications} 
            onChange={e => setData({...data, certifications: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 11 Optional Projects
    <div key="projects" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Notable Projects</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Key Projects">
          <textarea 
            rows={4}
            autoFocus
            placeholder="e.g. Built a custom React framework..."
            value={data.projects} 
            onChange={e => setData({...data, projects: e.target.value})} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium resize-none" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 12 Optional Languages
    <div key="lang" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Languages</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Language Proficiency">
          <input 
            autoFocus
            type="text" 
            placeholder="e.g. English (Native), Spanish (Fluent)"
            value={data.languages} 
            onChange={e => setData({...data, languages: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 13 Optional Hobbies
    <div key="hobbies" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Hobbies & Interests</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Interests">
          <input 
            autoFocus
            type="text" 
            placeholder="e.g. Photography, Open Source"
            value={data.hobbies} 
            onChange={e => setData({...data, hobbies: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 14 Optional References
    <div key="references" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">References</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Professional References">
          <textarea 
            rows={3}
            autoFocus
            placeholder="e.g. Available upon request"
            value={data.references} 
            onChange={e => setData({...data, references: e.target.value})} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium resize-none" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-app-accent text-app-title px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-app-accent-hover transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20">
          {step === 15 ? 'Forge Resume' : 'Continue'} <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 15 Optional Awards
    <div key="awards" className="flex flex-col w-full max-w-xl bg-app-card border border-app-border p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold text-app-title tracking-tight leading-tight mb-3">Awards & Honors</h2>
      </div>
      <div className="space-y-6">
        <InputWrapper label="Achievements">
          <input 
            autoFocus
            type="text" 
            placeholder="e.g. Employee of the Year 2022"
            value={data.awards} 
            onChange={e => setData({...data, awards: e.target.value})} 
            onKeyDown={e => e.key === 'Enter' && handleNext()} 
            className="w-full bg-app-input border border-app-border rounded-xl px-5 py-4 text-app-title focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium" 
          />
        </InputWrapper>
      </div>
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-app-border">
        <button onClick={handleBack} className="text-app-text hover:text-app-title transition-colors flex items-center gap-2 text-sm font-medium"><ChevronLeft size={18}/> Back</button>
        <button onClick={handleNext} className="bg-white text-black px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2 shadow-xl shadow-white/10">
          Forge Resume <ChevronRight size={18}/>
        </button>
      </div>
    </div>,

    // 16 Generating
    <div key="generating" className="flex flex-col items-center justify-center space-y-6 p-12 bg-app-card border border-app-border rounded-3xl backdrop-blur-xl shadow-2xl">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-xl animate-pulse"></div>
        <div className="bg-app-bg p-4 rounded-full relative z-10 border border-app-border">
          <Loader2 className="w-10 h-10 text-app-accent animate-spin" />
        </div>
      </div>
      <h2 className="text-2xl font-semibold text-app-title tracking-tight mt-4">Compiling Document...</h2>
      <p className="text-app-text text-sm">Processing formatting and layout rules.</p>
    </div>
  ];

  return (
    <div className="min-h-screen bg-app-bg flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans">
      
      {/* Refined Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-app-accent/20 via-app-bg to-app-bg pointer-events-none" />
      <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />

      {/* Structured Progress Indicator */}
      {step > 0 && step < 16 && step !== 8 && (
        <div className="fixed top-0 left-0 right-0 p-6 flex justify-center items-center gap-8 z-40 bg-gradient-to-b from-app-bg to-transparent backdrop-blur-[2px]">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-app-accent tracking-[0.2em] uppercase">
              {getStepProgressText()}
            </span>
            <div className="h-1 w-1 bg-app-border rounded-full" />
            <span className="text-[10px] font-bold text-app-text tracking-[0.2em]">
              {getPercentage()}
            </span>
          </div>
          <div className="flex gap-2 bg-app-card p-1.5 rounded-full border border-app-border backdrop-blur-md hidden sm:flex">
            {step <= 7 ? (
              [1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className={`h-1.5 w-6 rounded-full transition-colors duration-500 ${step >= i ? 'bg-indigo-500 shadow-lg shadow-indigo-500/50' : 'bg-app-hover'}`} />
              ))
            ) : (
              selectedOptional.map((opt) => {
                const optIndices = { gpa: 9, certifications: 10, projects: 11, languages: 12, hobbies: 13, references: 14, awards: 15 };
                const optStep = optIndices[opt as keyof typeof optIndices];
                return (
                  <div key={opt} className={`h-1.5 w-6 rounded-full transition-colors duration-500 ${step >= optStep ? 'bg-indigo-500 shadow-lg shadow-indigo-500/50' : 'bg-app-hover'}`} />
                );
              })
            )}
          </div>
        </div>
      )}


      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 15, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-center z-10 pt-16 md:pt-0"
        >
          {steps[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
