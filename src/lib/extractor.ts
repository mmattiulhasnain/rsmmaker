import { ResumeData, exampleResumeData } from '../types';

export async function extractTextFromPDF(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    text += strings.join(' ') + '\n';
  }
  return text;
}

export async function extractTextFromDocx(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

export function parseTextToResumeData(text: string): ResumeData {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const data = JSON.parse(JSON.stringify(exampleResumeData)); // clone default
  
  data.fullName = '';
  data.email = '';
  data.phone = '';
  data.location = '';
  data.skills = '';
  data.summary = '';
  data.linkedIn = '';
  data.experiences = [];
  data.educations = [];
  
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i;
  const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const linkRegex = /(linkedin\.com\/in\/[a-zA-Z0-9_-]+)/i;

  let headerLines = lines.slice(0, 15);
  
  for (const line of headerLines) {
    if (!data.email && emailRegex.test(line)) {
      data.email = line.match(emailRegex)?.[0] || '';
    }
    if (!data.phone && phoneRegex.test(line)) {
      data.phone = line.match(phoneRegex)?.[0] || '';
    }
    if (!data.linkedIn && linkRegex.test(line)) {
      data.linkedIn = line.match(linkRegex)?.[0] || '';
    }
  }

  for (const line of headerLines) {
    if (!data.fullName && !emailRegex.test(line) && !phoneRegex.test(line) && !linkRegex.test(line) && line.split(' ').length <= 4 && line.length > 2) {
      data.fullName = line;
      break;
    }
  }

  let currentSection = 'summary';
  let summaryText: string[] = [];
  let skillsText: string[] = [];
  
  let currentExp: any = null;
  let currentEdu: any = null;

  const sectionHeaders = {
    experience: ['experience', 'work history', 'employment', 'professional experience'],
    education: ['education', 'academic background', 'academic'],
    skills: ['skills', 'technologies', 'core competencies', 'technical skills'],
    summary: ['summary', 'profile', 'about me', 'professional summary']
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();
    
    let matchedSection = false;
    for (const [sec, keywords] of Object.entries(sectionHeaders)) {
      if (keywords.some(k => lower === k || lower.startsWith(k + ':'))) {
        currentSection = sec;
        matchedSection = true;
        break;
      }
    }
    
    if (matchedSection) continue;

    if (currentSection === 'summary') {
      if (line !== data.fullName && line !== data.email && line !== data.phone && (!data.linkedIn || !line.includes(data.linkedIn))) {
        summaryText.push(line);
      }
    } else if (currentSection === 'skills') {
      skillsText.push(line);
    } else if (currentSection === 'experience') {
      const isDate = /(20\d{2}|19\d{2})|present/i.test(line);
      if (!currentExp || (isDate && currentExp.experienceDesc.length > 10)) {
        currentExp = { id: Math.random().toString(), jobTitle: line, company: '', jobLocation: '', jobDates: '', experienceDesc: '' };
        data.experiences.push(currentExp);
      } else {
        if (!currentExp.company && !isDate) currentExp.company = line;
        else if (!currentExp.jobDates && isDate) currentExp.jobDates = line;
        else currentExp.experienceDesc += (currentExp.experienceDesc ? '\n' : '') + line;
      }
    } else if (currentSection === 'education') {
      const isDate = /(20\d{2}|19\d{2})/.test(line);
      if (!currentEdu || (isDate && currentEdu.university)) {
        currentEdu = { id: Math.random().toString(), degree: line, major: '', university: '', gradDate: '', gpa: '' };
        data.educations.push(currentEdu);
      } else {
        if (!currentEdu.university && !isDate) currentEdu.university = line;
        else if (!currentEdu.gradDate && isDate) currentEdu.gradDate = line;
      }
    }
  }

  data.summary = summaryText.join(' ').trim();
  data.skills = skillsText.join(', ').replace(/,,/g, ',').trim();
  
  if (data.experiences.length === 0) data.experiences.push({ id: '1', jobTitle: '', company: '', jobLocation: '', jobDates: '', experienceDesc: '' });
  if (data.educations.length === 0) data.educations.push({ id: '1', degree: '', major: '', university: '', gradDate: '', gpa: '' });

  return data;
}
