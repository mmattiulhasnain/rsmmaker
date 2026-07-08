/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import ResumeWizard from './components/ResumeWizard';
import ResumeEditor from './components/ResumeEditor';
import { ResumeData, initialResumeData } from './types';

export default function App() {
  const [editorTheme, setEditorTheme] = useState<'dark' | 'desert' | 'light'>(() => {
    return (localStorage.getItem('editorTheme') as 'dark' | 'desert' | 'light') || 'dark';
  });

  const [data, setData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old data if necessary
        if (!parsed.experiences) {
          parsed.experiences = [{
            id: '1',
            jobTitle: parsed.jobTitle || '',
            company: parsed.company || '',
            jobLocation: parsed.jobLocation || '',
            jobDates: parsed.jobDates || '',
            experienceDesc: parsed.experienceDesc || ''
          }];
        }
        if (!parsed.educations) {
          parsed.educations = [{
            id: '1',
            degree: parsed.degree || '',
            major: parsed.major || '',
            university: parsed.university || '',
            gradDate: parsed.gradDate || '',
            gpa: parsed.gpa || ''
          }];
        }
        return { ...initialResumeData, ...parsed };
      } catch (e) {
        return initialResumeData;
      }
    }
    return initialResumeData;
  });
  
  const [isComplete, setIsComplete] = useState(() => {
    return localStorage.getItem('resumeComplete') === 'true';
  });


  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('resumeComplete', String(isComplete));
  }, [isComplete]);

  useEffect(() => {
    localStorage.setItem('editorTheme', editorTheme);
    
    const themeStyles = {
      dark: {
        '--app-bg': '#0A0A0B',
        '--app-text': '#cbd5e1',
        '--app-title': '#ffffff',
        '--app-panel': 'rgba(6, 6, 8, 0.7)',
        '--app-border': 'rgba(255, 255, 255, 0.05)',
        '--app-input': 'rgba(0, 0, 0, 0.4)',
        '--app-input-border': 'rgba(255, 255, 255, 0.1)',
        '--app-accent': '#6366f1',
        '--app-accent-hover': '#4f46e5',
        '--app-card': 'rgba(255, 255, 255, 0.03)',
        '--app-hover': 'rgba(255, 255, 255, 0.1)',
      },
      desert: {
        '--app-bg': '#1c1612',
        '--app-text': '#e3d5ca',
        '--app-title': '#f5ebe0',
        '--app-panel': 'rgba(32, 24, 20, 0.8)',
        '--app-border': 'rgba(212, 163, 115, 0.15)',
        '--app-input': 'rgba(16, 12, 10, 0.5)',
        '--app-input-border': 'rgba(212, 163, 115, 0.25)',
        '--app-accent': '#d4a373',
        '--app-accent-hover': '#c9935a',
        '--app-card': 'rgba(212, 163, 115, 0.06)',
        '--app-hover': 'rgba(212, 163, 115, 0.15)',
      },
      light: {
        '--app-bg': '#f8fafc',
        '--app-text': '#475569',
        '--app-title': '#0f172a',
        '--app-panel': 'rgba(255, 255, 255, 0.85)',
        '--app-border': 'rgba(15, 23, 42, 0.08)',
        '--app-input': '#ffffff',
        '--app-input-border': 'rgba(15, 23, 42, 0.15)',
        '--app-accent': '#4f46e5',
        '--app-accent-hover': '#3730a3',
        '--app-card': 'rgba(15, 23, 42, 0.03)',
        '--app-hover': 'rgba(15, 23, 42, 0.06)',
      }
    };

    const root = document.documentElement;
    const styles = themeStyles[editorTheme];
    Object.entries(styles).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }, [editorTheme]);

  return (
    <div className="min-h-screen">
      {isComplete ? (
        <ResumeEditor 
          initialData={data} 
          onUpdateData={setData} 
          onReset={() => {
            setIsComplete(false);
            setData(initialResumeData);
          }}
          editorTheme={editorTheme}
          onUpdateTheme={setEditorTheme}
        />
      ) : (
        <ResumeWizard 
          data={data} 
          setData={setData} 
          onComplete={() => setIsComplete(true)}
        />
      )}
    </div>
  );
}
