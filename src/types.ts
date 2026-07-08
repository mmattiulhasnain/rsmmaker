export interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  jobLocation: string;
  jobDates: string;
  experienceDesc: string;
}

export interface Education {
  id: string;
  degree: string;
  major: string;
  university: string;
  gradDate: string;
  gpa: string;
}

export interface ResumeData {
  fullName: string;
  dob: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  
  experiences: Experience[];
  educations: Education[];
  
  skills: string;
  summary: string;
  certifications: string;
  projects: string;
  languages: string;
  hobbies: string;
  bloodGroup: string;
  references: string;
  awards: string;
  
  profileImage?: string;
  themeColor?: string;
  fontFamily?: string;
  fontSize?: 'sm' | 'base' | 'lg';
  layoutSpacing?: 'compact' | 'comfortable' | 'spacious';
}

export const initialResumeData: ResumeData = {
  fullName: '',
  dob: '',
  email: '',
  phone: '',
  location: '',
  linkedIn: '',
  
  experiences: [
    {
      id: '1',
      jobTitle: '',
      company: '',
      jobLocation: '',
      jobDates: '',
      experienceDesc: ''
    }
  ],
  educations: [
    {
      id: '1',
      degree: '',
      major: '',
      university: '',
      gradDate: '',
      gpa: ''
    }
  ],
  
  skills: '',
  summary: '',
  certifications: '',
  projects: '',
  languages: '',
  hobbies: '',
  bloodGroup: '',
  references: '',
  awards: '',
};

export const exampleResumeData: ResumeData = {
  fullName: 'Alex Rivera',
  dob: 'August 1993',
  email: 'alex.rivera@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  linkedIn: 'linkedin.com/in/arivera',
  
  experiences: [
    {
      id: '1',
      jobTitle: 'Senior Frontend Engineer',
      company: 'TechFlow Solutions',
      jobLocation: 'San Francisco, CA',
      jobDates: 'Jan 2021 - Present',
      experienceDesc: '• Led a team of 4 developers to rebuild the core customer dashboard in React and TypeScript, improving load times by 40%.\n• Implemented complex state management using Redux Toolkit and optimized rendering performance for large data sets.\n• Collaborated closely with design and product teams to establish a cohesive UI component library used across 3 major products.'
    },
    {
      id: '2',
      jobTitle: 'Software Developer',
      company: 'DataSphere Inc',
      jobLocation: 'Austin, TX',
      jobDates: 'Jun 2017 - Dec 2020',
      experienceDesc: '• Developed and maintained scalable full-stack web applications using Node.js and React.\n• Integrated third-party APIs including Stripe for payments and Twilio for notifications.\n• Championed the transition from RESTful APIs to GraphQL, reducing over-fetching and speeding up client development.'
    }
  ],
  educations: [
    {
      id: '1',
      degree: 'Master of Science',
      major: 'Computer Science',
      university: 'University of Texas at Austin',
      gradDate: 'May 2017',
      gpa: '3.9/4.0'
    },
    {
      id: '2',
      degree: 'Bachelor of Science',
      major: 'Software Engineering',
      university: 'Texas A&M University',
      gradDate: 'May 2015',
      gpa: '3.7/4.0'
    }
  ],
  
  skills: 'React, TypeScript, Node.js, Next.js, GraphQL, Tailwind CSS, AWS, Docker, Git, CI/CD',
  summary: 'Detail-oriented and product-driven software engineer with over 6 years of experience building highly interactive web applications. Passionate about creating accessible, performant, and beautiful user interfaces. Adept at bridging the gap between design and engineering to deliver polished user experiences.',
  certifications: 'AWS Certified Solutions Architect – Associate (2022)\nMeta Front-End Developer Certificate (2021)',
  projects: 'RSM Maker App\n• Built an open-source, client-side React application for generating and customizing professional resumes. Used Tailwind CSS for varied template designs.\n\nCrypto Dashboard\n• A personal project tracking real-time crypto prices using WebSockets and D3.js for data visualization.',
  languages: 'English (Native)\nSpanish (Fluent)\nFrench (Basic)',
  hobbies: 'Rock Climbing, Specialty Coffee Roasting, Open Source Contributing',
  bloodGroup: 'O+',
  references: 'Available upon request',
  awards: 'Hackathon Winner - TechFlow Innovate 2022\nDean\'s List for 4 consecutive semesters',
};

