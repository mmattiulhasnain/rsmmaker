import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { ResumeData, Experience, Education } from '../types';
import { Printer, Save, Upload, LayoutTemplate, RefreshCcw, Sidebar as SidebarIcon, Plus, Trash2, X, Palette, Download, FileText, ChevronDown, User, Briefcase, GraduationCap, ArrowUp, ArrowDown, Type, AlignLeft, Moon, Sun, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PhotoCapture from './PhotoCapture';
import { MinimalLayout, ClassicLayout, ModernLayout, ElegantLayout, TechLayout, CreativeLayout, ExecutiveLayout, ProfessionalLayout, PremiumDesertLayout, PremiumGalaxyLayout, PremiumWhiteLayout, ATSFriendlyLayout, HarvardLayout, CorporateLayout, ExecutiveProLayout, ModernCleanLayout } from './templates';

interface Props {
  initialData: ResumeData;
  onUpdateData: (data: ResumeData) => void;
  onReset: () => void;
  editorTheme: 'dark' | 'desert' | 'light';
  onUpdateTheme: (theme: 'dark' | 'desert' | 'light') => void;
}

export default function ResumeEditor({ initialData, onUpdateData, onReset, editorTheme, onUpdateTheme }: Props) {
  const [data, setData] = useState<ResumeData>({
    ...initialData,
    themeColor: initialData.themeColor || '#4f46e5',
    fontFamily: initialData.fontFamily || 'sans',
    fontSize: initialData.fontSize || 'base',
    layoutSpacing: initialData.layoutSpacing || 'comfortable'
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'content' | 'templates' | 'appearance'>('content');
  const [theme, setTheme] = useState<'minimal' | 'classic' | 'modern' | 'elegant' | 'tech' | 'creative' | 'executive' | 'professional' | 'desert' | 'galaxy' | 'white' | 'ats' | 'harvard' | 'corporate' | 'executive-pro' | 'modern-clean'>('modern-clean');


  useEffect(() => {
    onUpdateData(data);
  }, [data, onUpdateData]);

  const handleChange = (field: keyof ResumeData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleThemeToggle = (newTheme: 'dark' | 'desert' | 'light') => {
    onUpdateTheme(newTheme);
  };

  const handleExperienceChange = (id: string, field: keyof Experience, value: string) => {
    setData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const handleEducationChange = (id: string, field: keyof Education, value: string) => {
    setData(prev => ({
      ...prev,
      educations: prev.educations.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const addExperience = () => {
    setData(prev => ({
      ...prev,
      experiences: [...prev.experiences, { id: Math.random().toString(), jobTitle: '', company: '', jobLocation: '', jobDates: '', experienceDesc: '' }]
    }));
  };

  const removeExperience = (id: string) => {
    setData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    setData(prev => ({
      ...prev,
      educations: [...prev.educations, { id: Math.random().toString(), degree: '', major: '', university: '', gradDate: '', gpa: '' }]
    }));
  };

  const removeEducation = (id: string) => {
    setData(prev => ({
      ...prev,
      educations: prev.educations.filter(edu => edu.id !== id)
    }));
  };

  const moveExperience = (id: string, direction: 'up' | 'down') => {
    const index = data.experiences.findIndex(exp => exp.id === id);
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === data.experiences.length - 1)) return;
    const newExperiences = [...data.experiences];
    const temp = newExperiences[index];
    newExperiences[index] = newExperiences[index + (direction === 'up' ? -1 : 1)];
    newExperiences[index + (direction === 'up' ? -1 : 1)] = temp;
    setData(prev => ({ ...prev, experiences: newExperiences }));
  };

  const moveEducation = (id: string, direction: 'up' | 'down') => {
    const index = data.educations.findIndex(edu => edu.id === id);
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === data.educations.length - 1)) return;
    const newEducations = [...data.educations];
    const temp = newEducations[index];
    newEducations[index] = newEducations[index + (direction === 'up' ? -1 : 1)];
    newEducations[index + (direction === 'up' ? -1 : 1)] = temp;
    setData(prev => ({ ...prev, educations: newEducations }));
  };

  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [showPrintHint, setShowPrintHint] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportJson = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        setData(importedData);
      } catch (err) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleExportWord = () => {
    const preview = document.getElementById('resume-preview-content');
    if (!preview) return;

    // We clone the preview element
    const clone = preview.cloneNode(true) as HTMLElement;

    // Helper to recursively copy computed styles to inline styles
    const copyComputedStyles = (source: HTMLElement, target: HTMLElement) => {
      const computed = window.getComputedStyle(source);
      
      // Copy key design presentation properties that Word and web browsers support
      const propsToCopy = [
        'font-family', 'font-size', 'font-weight', 'line-height', 'color', 
        'background-color', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
        'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
        'border-top-width', 'border-top-style', 'border-top-color',
        'border-bottom-width', 'border-bottom-style', 'border-bottom-color',
        'border-left-width', 'border-left-style', 'border-left-color',
        'border-right-width', 'border-right-style', 'border-right-color',
        'text-align', 'text-transform', 'letter-spacing', 'display',
        'width', 'height', 'max-width', 'border-radius', 'vertical-align',
        'box-sizing'
      ];

      propsToCopy.forEach(prop => {
        const val = computed.getPropertyValue(prop);
        if (val) {
          target.style.setProperty(prop, val);
        }
      });

      // Layout translation for Word compatibility (Tables are the absolute gold-standard in MS Word)
      const classes = source.className || '';
      
      // If it's a grid row or side-by-side flex block, convert them to Word-friendly table format inline
      if (classes.includes('grid-cols-2') || classes.includes('grid-cols-3') || (classes.includes('flex') && !classes.includes('flex-col') && !classes.includes('flex-wrap'))) {
        target.style.display = 'table';
        target.style.width = '100%';
        target.style.tableLayout = 'fixed';
        target.style.borderCollapse = 'collapse';
        
        // Convert children to table-cells
        Array.from(target.children).forEach((child) => {
          const c = child as HTMLElement;
          c.style.display = 'table-cell';
          c.style.verticalAlign = 'top';
          c.style.padding = '8px';
          
          if (classes.includes('grid-cols-2')) {
            c.style.width = '50%';
          } else if (classes.includes('grid-cols-3')) {
            c.style.width = '33.33%';
          }
        });
      }

      // Explicit percentage widths matching Tailwind
      if (classes.includes('w-1/3') || classes.includes('md:w-1/3')) {
        target.style.width = '33.33%';
        target.style.display = 'table-cell';
        target.style.verticalAlign = 'top';
      }
      if (classes.includes('w-2/3') || classes.includes('md:w-2/3')) {
        target.style.width = '66.66%';
        target.style.display = 'table-cell';
        target.style.verticalAlign = 'top';
      }
      if (classes.includes('w-1/2') || classes.includes('md:w-1/2')) {
        target.style.width = '50%';
        target.style.display = 'table-cell';
        target.style.verticalAlign = 'top';
      }
      if (classes.includes('w-1/4') || classes.includes('md:w-1/4')) {
        target.style.width = '25%';
        target.style.display = 'table-cell';
        target.style.verticalAlign = 'top';
      }
      if (classes.includes('w-3/4') || classes.includes('md:w-3/4')) {
        target.style.width = '75%';
        target.style.display = 'table-cell';
        target.style.verticalAlign = 'top';
      }

      // Text aligns
      if (classes.includes('justify-between')) {
        const children = Array.from(target.children);
        if (children.length >= 2) {
          (children[0] as HTMLElement).style.textAlign = 'left';
          (children[children.length - 1] as HTMLElement).style.textAlign = 'right';
        }
      }

      // Recursively style all child elements
      const sourceChildren = Array.from(source.children);
      const targetChildren = Array.from(target.children);
      
      for (let i = 0; i < sourceChildren.length; i++) {
        if (sourceChildren[i] && targetChildren[i]) {
          copyComputedStyles(sourceChildren[i] as HTMLElement, targetChildren[i] as HTMLElement);
        }
      }
    };

    // Style the cloned node recursively
    copyComputedStyles(preview, clone);

    const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Resume Export</title>
        <style>
          /* Base word processing page settings and resets */
          body { 
            margin: 0;
            padding: 0;
            background-color: white;
            font-family: 'Arial', 'Inter', sans-serif;
          }
          p, div, span, li, h1, h2, h3, h4, h5, h6 {
            margin: 0;
            word-wrap: break-word;
          }
        </style>
      </head>
      <body>
    `;
    const footer = "</body></html>";
    const html = header + clone.innerHTML + footer;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.fullName.replace(/\s+/g, '_') || 'Resume'}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `resume-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    setShowPrintHint(true);
    setTimeout(() => {
      setShowPrintHint(false);
      window.print();
    }, 2500);
  };

  const handleReset = () => {
    setShowConfirmReset(true);
  };

  const confirmReset = () => {
    setShowConfirmReset(false);
    onReset();
  };

  return (
    <div className="min-h-screen bg-app-bg flex overflow-hidden print:overflow-visible print:bg-white print:h-auto font-sans text-app-text">
      
      {/* Background ambient gradient for editor mode */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-app-accent/10 via-app-bg to-app-bg pointer-events-none print:hidden" />

      {/* Editor Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ width: 0, opacity: 0, x: -50 }}
            animate={{ width: '100%', opacity: 1, x: 0 }}
            exit={{ width: 0, opacity: 0, x: -50 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            className="h-screen max-w-full sm:max-w-[420px] bg-app-bg backdrop-blur-3xl border-r border-app-border flex flex-col shrink-0 z-50 absolute sm:relative shadow-2xl print:hidden"
          >
            <div className="p-6 border-b border-app-border sticky top-0 bg-app-bg/80 backdrop-blur-md z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-app-title font-extrabold text-xl tracking-tight">
                  RSM<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Maker</span>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="text-app-text hover:text-app-title p-2 bg-app-card hover:bg-app-hover rounded-lg transition-colors border border-app-border">
                  <X size={18} />
                </button>
              </div>
              <div className="flex gap-2">
                <button 
                                    onClick={() => setActiveTab('content')} 
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border ${activeTab === 'content' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}`}
                >
                  Content
                </button>
                <button 
                  onClick={() => setActiveTab('templates')} 
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border ${activeTab === 'templates' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}`}
                >
                  Templates
                </button>
                <button 
                  onClick={() => setActiveTab('appearance')} 
                  className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border ${activeTab === 'appearance' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}`}
                >
                  Appearance
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-10 scrollbar-hide">
              
              {activeTab === 'content' && (
                <>
                  {/* Personal Info */}
                  <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <User className="text-app-accent w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Identity</h3>
                </div>
                <div className="mb-8 flex justify-center p-6 bg-black/20 rounded-2xl border border-app-border">
                  <PhotoCapture 
                    currentImage={data.profileImage}
                    onPhotoCapture={(img) => handleChange('profileImage', img)}
                    onRemove={() => handleChange('profileImage', '')}
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Full Name</label>
                    <input className="sidebar-input" placeholder="Full Name" value={data.fullName} onChange={e => handleChange('fullName', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Email Address</label>
                    <input className="sidebar-input" placeholder="Email" value={data.email} onChange={e => handleChange('email', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Phone</label>
                    <input className="sidebar-input" placeholder="Phone" value={data.phone} onChange={e => handleChange('phone', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Location</label>
                    <input className="sidebar-input" placeholder="Location" value={data.location} onChange={e => handleChange('location', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">LinkedIn</label>
                    <input className="sidebar-input" placeholder="LinkedIn" value={data.linkedIn} onChange={e => handleChange('linkedIn', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">DOB / Age</label>
                    <input className="sidebar-input" placeholder="Date of Birth / Age" value={data.dob} onChange={e => handleChange('dob', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Blood Group</label>
                    <input className="sidebar-input" placeholder="Blood Group (e.g., O+)" value={data.bloodGroup || ''} onChange={e => handleChange('bloodGroup', e.target.value)} /></div>
                </div>
              </section>

              {/* Summary */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <FileText className="text-app-accent w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Summary</h3>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Executive Summary</label>
                    <span className="text-[9px] text-app-accent/70 uppercase tracking-widest">Markdown Supported</span>
                  </div>
                  <textarea className="sidebar-textarea" rows={5} placeholder="Executive Summary..." value={data.summary} onChange={e => handleChange('summary', e.target.value)} />
                </div>
              </section>

              {/* Experience */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <Briefcase className="text-app-accent w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Experience</h3>
                  </div>
                  <button onClick={addExperience} className="text-app-accent hover:text-app-title bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-[10px] uppercase font-bold transition-all">
                    <Plus size={12} /> Add
                  </button>
                </div>
                <div className="space-y-6">
                  <AnimatePresence>
                    {data.experiences.map((exp, index) => (
                      <motion.div key={exp.id} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, height: 0 }} className="p-5 bg-black/20 border border-app-border rounded-2xl space-y-4 relative group">
                        <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => moveExperience(exp.id, 'up')} disabled={index === 0} className="text-app-text hover:text-app-title bg-app-card p-1.5 rounded disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowUp size={14} />
                          </button>
                          <button onClick={() => moveExperience(exp.id, 'down')} disabled={index === data.experiences.length - 1} className="text-app-text hover:text-app-title bg-app-card p-1.5 rounded disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowDown size={14} />
                          </button>
                          <button onClick={() => removeExperience(exp.id)} className="text-app-text hover:text-red-400 bg-app-card p-1.5 rounded ml-2">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="text-[10px] text-app-accent uppercase font-bold tracking-[0.2em]">Role {index + 1}</div>
                        <input className="sidebar-input" placeholder="Job Title" value={exp.jobTitle} onChange={e => handleExperienceChange(exp.id, 'jobTitle', e.target.value)} />
                        <input className="sidebar-input" placeholder="Company Name" value={exp.company} onChange={e => handleExperienceChange(exp.id, 'company', e.target.value)} />
                        <div className="grid grid-cols-2 gap-3">
                          <input className="sidebar-input" placeholder="Dates" value={exp.jobDates} onChange={e => handleExperienceChange(exp.id, 'jobDates', e.target.value)} />
                          <input className="sidebar-input" placeholder="Location" value={exp.jobLocation} onChange={e => handleExperienceChange(exp.id, 'jobLocation', e.target.value)} />
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Responsibilities</label>
                            <span className="text-[9px] text-app-accent/70 uppercase tracking-widest">Markdown</span>
                          </div>
                          <textarea className="sidebar-textarea" rows={4} placeholder="Key Responsibilities..." value={exp.experienceDesc} onChange={e => handleExperienceChange(exp.id, 'experienceDesc', e.target.value)} />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </section>

              {/* Education */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <GraduationCap className="text-app-accent w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Education</h3>
                  </div>
                  <button onClick={addEducation} className="text-app-accent hover:text-app-title bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-[10px] uppercase font-bold transition-all">
                    <Plus size={12} /> Add
                  </button>
                </div>
                <div className="space-y-6">
                  <AnimatePresence>
                    {data.educations.map((edu, index) => (
                      <motion.div key={edu.id} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, height: 0 }} className="p-5 bg-black/20 border border-app-border rounded-2xl space-y-4 relative group">
                        <div className="absolute top-4 right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => moveEducation(edu.id, 'up')} disabled={index === 0} className="text-app-text hover:text-app-title bg-app-card p-1.5 rounded disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowUp size={14} />
                          </button>
                          <button onClick={() => moveEducation(edu.id, 'down')} disabled={index === data.educations.length - 1} className="text-app-text hover:text-app-title bg-app-card p-1.5 rounded disabled:opacity-30 disabled:cursor-not-allowed">
                            <ArrowDown size={14} />
                          </button>
                          <button onClick={() => removeEducation(edu.id)} className="text-app-text hover:text-red-400 bg-app-card p-1.5 rounded ml-2">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="text-[10px] text-app-accent uppercase font-bold tracking-[0.2em]">Degree {index + 1}</div>
                        <input className="sidebar-input" placeholder="Institution / University" value={edu.university} onChange={e => handleEducationChange(edu.id, 'university', e.target.value)} />
                        <div className="grid grid-cols-2 gap-3">
                          <input className="sidebar-input" placeholder="Degree Type" value={edu.degree} onChange={e => handleEducationChange(edu.id, 'degree', e.target.value)} />
                          <input className="sidebar-input" placeholder="Field of Study" value={edu.major} onChange={e => handleEducationChange(edu.id, 'major', e.target.value)} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <input className="sidebar-input" placeholder="Graduation Date" value={edu.gradDate} onChange={e => handleEducationChange(edu.id, 'gradDate', e.target.value)} />
                          <input className="sidebar-input" placeholder="GPA / Grades" value={edu.gpa} onChange={e => handleEducationChange(edu.id, 'gpa', e.target.value)} />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </section>

              {/* Additional Details */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                    <LayoutTemplate className="text-app-accent w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Addendums</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Core Skills</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Comma separated list..." value={data.skills} onChange={e => handleChange('skills', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Projects</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Notable Projects..." value={data.projects} onChange={e => handleChange('projects', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Certifications</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Certifications..." value={data.certifications} onChange={e => handleChange('certifications', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Languages</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Spoken/Written Languages..." value={data.languages} onChange={e => handleChange('languages', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Hobbies</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Interests & Hobbies..." value={data.hobbies} onChange={e => handleChange('hobbies', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">References</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="References..." value={data.references} onChange={e => handleChange('references', e.target.value)} /></div>
                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Awards</label>
                    <textarea className="sidebar-textarea" rows={3} placeholder="Awards & Honors..." value={data.awards} onChange={e => handleChange('awards', e.target.value)} /></div>
                </div>
              </section>
                </>
              )}

              
              {activeTab === 'templates' && (
                <section>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                      <LayoutTemplate className="text-app-accent w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Select Template</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                                            { id: 'executive-pro', name: 'Executive Pro', desc: 'Sleek executive look' },
                      { id: 'modern-clean', name: 'Modern Clean', desc: 'Two column clean design' },
                      { id: 'harvard', name: 'Harvard', desc: 'Classic academic layout' },
                      { id: 'ats', name: 'ATS Friendly', desc: 'Optimized for parsers' },
                      { id: 'corporate', name: 'Corporate', desc: 'Clean & professional' },
                      { id: 'minimal', name: 'Minimalist', desc: 'Simple & clean design' },
                      { id: 'classic', name: 'Classic', desc: 'Traditional structure' },
                      { id: 'modern', name: 'Modern', desc: 'Bold typography' },
                      { id: 'elegant', name: 'Elegant', desc: 'Sophisticated style' },
                      { id: 'tech', name: 'Tech', desc: 'For tech professionals' },
                      { id: 'creative', name: 'Creative', desc: 'Stand out from the crowd' },
                      { id: 'executive', name: 'Executive', desc: 'C-level presentation' },
                      { id: 'professional', name: 'Professional', desc: 'Industry standard' },
                      { id: 'desert', name: 'Desert', desc: 'Warm premium theme' },
                      { id: 'galaxy', name: 'Galaxy', desc: 'Dark premium theme' },
                      { id: 'white', name: 'White', desc: 'Crisp & bright' }
                    ].map(tpl => (
                      <button
                        key={tpl.id}
                        onClick={() => setTheme(tpl.id as any)}
                        className={`flex flex-col text-left p-4 rounded-xl border transition-all ${theme === tpl.id ? 'bg-indigo-500/20 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.2)] scale-[1.02]' : 'bg-app-card border-app-border hover:bg-app-hover'}`}
                      >
                        <span className="font-bold text-sm text-app-title">{tpl.name}</span>
                        <span className="text-[10px] text-app-text mt-1">{tpl.desc}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {activeTab === 'appearance' && (
                <>
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                        <Type className="text-app-accent w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Typography</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Font Family</label>
                        <select 
                          value={data.fontFamily || 'sans'} 
                          onChange={e => handleChange('fontFamily', e.target.value)}
                          className="sidebar-input cursor-pointer"
                        >
                          <option value="sans">Inter (Modern Sans)</option>
                          <option value="serif">Playfair Display (Serif)</option>
                          <option value="mono">JetBrains (Technical Mono)</option>
                          <option value="arial">Arial (Classic)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Base Size</label>
                        <select 
                          value={data.fontSize || 'base'} 
                          onChange={e => handleChange('fontSize', e.target.value)}
                          className="sidebar-input cursor-pointer"
                        >
                          <option value="sm">Compact (Small)</option>
                          <option value="base">Standard (Medium)</option>
                          <option value="lg">Prominent (Large)</option>
                        </select>
                      </div>
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                        <AlignLeft className="text-app-accent w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Spacing & Density</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Layout Spacing</label>
                        <select 
                          value={data.layoutSpacing || 'comfortable'} 
                          onChange={e => handleChange('layoutSpacing', e.target.value)}
                          className="sidebar-input cursor-pointer"
                        >
                          <option value="compact">Compact</option>
                          <option value="comfortable">Comfortable</option>
                          <option value="spacious">Spacious</option>
                        </select>
                      </div>
                    </div>
                  </section>
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                        <Palette className="text-app-accent w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-bold text-app-title uppercase tracking-[0.2em]">Color Palette</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Accent Color</label>
                        <div className="flex flex-wrap gap-2">
                          {[ '#4f46e5', '#3b82f6', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#64748b', '#0f172a'].map(color => (
                            <button
                              key={color}
                              onClick={() => handleChange('themeColor', color)}
                              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${data.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
                              style={{ backgroundColor: color }}
                              aria-label={`Select accent color ${color}`}
                            />
                          ))}
                          <label className="w-8 h-8 rounded-full border-2 border-dashed border-app-border flex items-center justify-center cursor-pointer hover:border-app-text transition-colors relative overflow-hidden">
                            <input 
                              type="color" 
                              value={data.themeColor || '#4f46e5'} 
                              onChange={(e) => handleChange('themeColor', e.target.value)}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                            />
                            <Palette size={12} className="text-app-text" />
                          </label>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Editor Content End */}

      {/* Preview Panel Start */}
      <div className="flex-1 h-screen overflow-y-auto relative print:h-auto print:overflow-visible">
        
        {/* Print Toolbar */}
        <div className="sticky top-0 z-40 bg-app-panel/80 backdrop-blur-xl border-b border-app-border px-6 py-4 flex justify-between items-center shadow-xl print:hidden">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2.5 rounded-xl bg-app-card text-app-text hover:text-white hover:bg-app-hover border border-app-border transition-all flex items-center gap-2"
                title="Open Sidebar"
              >
                <SidebarIcon size={18} />
              </button>
            )}
            <div className="hidden md:flex items-center gap-2 text-sm text-app-text font-medium bg-app-card px-4 py-2 rounded-xl border border-app-border">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Preview
            </div>

            {/* Global Theme Toggle */}
            <div className="flex items-center gap-1 bg-app-card p-1 rounded-xl border border-app-border">
              <button
                onClick={() => handleThemeToggle('dark')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${editorTheme === 'dark' ? 'bg-indigo-500/20 text-app-title border border-indigo-500/30' : 'text-app-text hover:text-app-title hover:bg-app-hover border border-transparent'}`}
                title="Sleek Dark Mode"
              >
                <Moon size={14} />
                <span className="hidden sm:inline">Dark</span>
              </button>
              <button
                onClick={() => handleThemeToggle('desert')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${editorTheme === 'desert' ? 'bg-[#d4a373]/20 text-[#f5ebe0] border border-[#d4a373]/30' : 'text-app-text hover:text-app-title hover:bg-app-hover border border-transparent'}`}
                title="Warm Premium Desert"
              >
                <Sparkles size={14} className="text-[#d4a373]" />
                <span className="hidden sm:inline">Desert</span>
              </button>
              <button
                onClick={() => handleThemeToggle('light')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${editorTheme === 'light' ? 'bg-indigo-500/10 text-indigo-900 border border-indigo-500/20' : 'text-app-text hover:text-app-title hover:bg-app-hover border border-transparent'}`}
                title="Crisp Light Mode"
              >
                <Sun size={14} className="text-indigo-600" />
                <span className="hidden sm:inline">Light</span>
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <button 
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 border border-red-500/20 active:scale-95 transition-all font-semibold text-xs md:text-sm cursor-pointer"
              title="Reset configuration and start fresh"
            >
              <RefreshCcw size={15} />
              <span className="hidden md:inline">Reset</span>
            </button>

            <label className="flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-xl bg-app-card text-app-title text-xs md:text-sm font-semibold hover:bg-app-hover border border-app-border active:scale-95 transition-all cursor-pointer">
              <Upload size={15} />
              <span className="hidden md:inline">Import Backup</span>
              <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
            </label>

            <button 
              onClick={handleExportJson}
              className="flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-xl bg-app-card text-app-title text-xs md:text-sm font-semibold hover:bg-app-hover border border-app-border active:scale-95 transition-all cursor-pointer"
              title="Download JSON Backup"
            >
              <Download size={15} />
              <span className="hidden md:inline">Export JSON</span>
            </button>

            <button 
              onClick={handleExportWord}
              className="flex items-center justify-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300 border border-indigo-500/20 active:scale-95 transition-all font-semibold text-xs md:text-sm cursor-pointer"
              title="Download Microsoft Word Document with embedded layout styles"
            >
              <FileText size={15} />
              <span>Word .doc</span>
            </button>

            <button 
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 px-4 py-2 md:px-6 md:py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs md:text-sm font-bold hover:from-indigo-600 hover:to-purple-700 active:scale-95 transition-all shadow-lg shadow-indigo-500/25 border border-indigo-400/50 cursor-pointer"
              title="Download PDF or Print document"
            >
              <Printer size={15} />
              <span>Print & Save PDF</span>
            </button>
          </div>
        </div>

        {/* Print Hint Overlay */}
        <AnimatePresence>
          {showPrintHint && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-indigo-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-medium border border-indigo-400 print:hidden"
            >
              <Printer size={18} />
              Use "Save as PDF" and enable "Background Graphics" in the print dialog.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Paper Canvas */}
        <div id="resume-preview-content" className="p-4 md:p-12 lg:p-16 flex justify-center print:p-0 min-h-max">
          <motion.div 
            layout
            className={`w-full max-w-[210mm] aspect-[1/1.414] bg-white shadow-2xl shadow-black/50 print:shadow-none print:m-0 rounded-sm relative overflow-hidden shrink-0 print:aspect-auto print:min-h-0 print:max-w-none print:w-auto border border-app-border print:border-none`}
            style={{
              '--font-sans': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--font-serif': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--font-mono': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--theme-accent': data.themeColor || '#4f46e5',
              '--text-scale': data.fontSize === 'sm' ? 0.9 : data.fontSize === 'lg' ? 1.1 : 1,
              padding: data.layoutSpacing === 'compact' ? '0' : data.layoutSpacing === 'spacious' ? '1rem' : '0',
              fontFamily: data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif'
            } as any}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(4px)' }}
                transition={{ duration: 0.25 }}
                className={`w-full h-full resume-size-${data.fontSize || 'base'} resume-spacing-${data.layoutSpacing || 'comfortable'}`}
              >
                {theme === 'minimal' && <MinimalLayout data={data} />}
                {theme === 'classic' && <ClassicLayout data={data} />}
                {theme === 'modern' && <ModernLayout data={data} />}
                {theme === 'elegant' && <ElegantLayout data={data} />}
                {theme === 'tech' && <TechLayout data={data} />}
                {theme === 'creative' && <CreativeLayout data={data} />}
                {theme === 'executive' && <ExecutiveLayout data={data} />}
                {theme === 'professional' && <ProfessionalLayout data={data} />}
                {theme === 'desert' && <PremiumDesertLayout data={data} />}
                {theme === 'galaxy' && <PremiumGalaxyLayout data={data} />}
                {theme === 'white' && <PremiumWhiteLayout data={data} />}
                {theme === 'corporate' && <CorporateLayout data={data} />}
                                {theme === 'executive-pro' && <ExecutiveProLayout data={data} />}
                {theme === 'modern-clean' && <ModernCleanLayout data={data} />}
                {theme === 'harvard' && <HarvardLayout data={data} />}
                {theme === 'ats' && <ATSFriendlyLayout data={data} />}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showConfirmReset && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 print:hidden"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              className="bg-app-panel border border-app-border p-8 rounded-3xl max-w-sm w-full shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-app-title mb-3">Wipe Configuration?</h2>
              <p className="text-app-text text-sm mb-8 leading-relaxed">
                This action will irrevocably erase all current data and return you to the initial setup phase.
              </p>
              <div className="flex gap-4 justify-end">
                <button 
                  onClick={() => setShowConfirmReset(false)}
                  className="px-5 py-2.5 text-sm font-semibold text-app-text hover:text-app-title hover:bg-app-hover rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmReset}
                  className="px-5 py-2.5 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-app-title border border-red-500/20 text-sm font-bold rounded-xl transition-colors"
                >
                  Execute Reset
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {showPrintHint && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-50 bg-app-accent text-app-title p-5 rounded-2xl shadow-2xl max-w-sm print:hidden border border-indigo-400/30 backdrop-blur-xl"
          >
            <div className="flex items-start gap-4">
              <div className="bg-app-border p-2 rounded-full mt-0.5">
                <Printer className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1.5 uppercase tracking-widest text-indigo-100">Preparing Document</h4>
                <p className="text-xs text-indigo-50 leading-relaxed opacity-90">
                  Please select "Save as PDF" as the destination, and check "Background graphics" under More settings for optimal layout preservation.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
