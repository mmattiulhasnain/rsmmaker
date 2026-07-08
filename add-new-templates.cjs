const fs = require('fs');
const path = require('path');

const templatesPath = path.join(__dirname, 'src', 'components', 'templates.tsx');
let content = fs.readFileSync(templatesPath, 'utf8');

const newTemplates = `
export const ExecutiveProLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif text-slate-800 bg-white">
    <div className="flex flex-col items-center justify-center text-center pb-8 mb-8 border-b-4" style={{ borderColor: 'var(--theme-accent, #333)' }}>
      {data.profileImage && (
        <img src={data.profileImage} alt="Profile" className="w-28 h-28 rounded-full object-cover mb-4 shadow-lg ring-4" style={{ ringColor: 'var(--theme-accent, #ccc)' }} />
      )}
      <h1 className="text-4xl font-black uppercase tracking-[0.1em] text-slate-900 mb-2">{data.fullName || 'Your Name'}</h1>
      <div className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--theme-accent, #666)' }}>{data.experiences?.[0]?.jobTitle || 'Professional Title'}</div>
      
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 font-sans">
        {data.location && <span className="flex items-center gap-1">📍 {data.location}</span>}
        {data.phone && <span className="flex items-center gap-1">📞 {data.phone}</span>}
        {data.email && <span className="flex items-center gap-1">✉️ {data.email}</span>}
        {data.linkedIn && <span className="flex items-center gap-1">🔗 {data.linkedIn}</span>}
        {data.dob && <span className="flex items-center gap-1">📅 {data.dob}</span>}
        {data.bloodGroup && <span className="flex items-center gap-1">🩸 {data.bloodGroup}</span>}
      </div>
    </div>
    
    <div className="flex flex-col gap-6 flex-1 font-sans">
      {data.summary && (
        <section className="mb-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-3 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Executive Profile</h2>
          <MarkdownText content={data.summary} className="text-sm leading-relaxed text-slate-700" />
        </section>
      )}

      {data.experiences && data.experiences.length > 0 && (
        <section className="mb-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Professional Experience</h2>
          <div className="space-y-6">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-end mb-1">
                  <div className="font-bold text-base text-slate-900">{exp.jobTitle}</div>
                  <div className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">{exp.jobDates}</div>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <div className="text-sm font-bold" style={{ color: 'var(--theme-accent, #333)' }}>{exp.company}</div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{exp.jobLocation}</div>
                </div>
                <MarkdownText content={exp.experienceDesc} className="text-sm leading-relaxed text-slate-700" />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-2 gap-8 mt-2">
        <div>
          {data.educations && data.educations.length > 0 && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Education</h2>
              <div className="space-y-4">
                {data.educations.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-sm text-slate-900">{edu.degree} {edu.major ? \`in \${edu.major}\` : ''}</div>
                    <div className="text-sm mt-1" style={{ color: 'var(--theme-accent, #333)' }}>{edu.university}</div>
                    <div className="flex justify-between mt-1 text-xs font-semibold text-slate-500">
                      <div>{edu.gradDate}</div>
                      {edu.gpa && <div>GPA: {edu.gpa}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          
          {data.languages && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Languages</h2>
              <MarkdownText content={data.languages} className="text-sm leading-relaxed text-slate-700" />
            </section>
          )}
        </div>

        <div>
          {data.skills && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Core Competencies</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.split(',').map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md border border-slate-200 shadow-sm">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </section>
          )}

          {data.certifications && (
            <section className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 border-l-4 pl-3" style={{ borderColor: 'var(--theme-accent, #333)' }}>Certifications</h2>
              <MarkdownText content={data.certifications} className="text-sm leading-relaxed text-slate-700" />
            </section>
          )}
        </div>
      </div>
    </div>
  </div>
);

export const ModernCleanLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-0 h-full print:h-auto flex flex-col font-sans text-gray-800 bg-white">
    <div className="flex" style={{ backgroundColor: 'var(--theme-accent, #2563eb)' }}>
      <div className="w-1/3 p-10 flex flex-col items-center justify-center text-white border-r border-white/20">
        {data.profileImage && (
          <img src={data.profileImage} alt="Profile" className="w-32 h-32 rounded-full object-cover shadow-2xl border-4 border-white/20 mb-6" />
        )}
      </div>
      <div className="w-2/3 p-10 flex flex-col justify-center text-white">
        <h1 className="text-5xl font-bold tracking-tight mb-2 drop-shadow-md">{data.fullName || 'Your Name'}</h1>
        <div className="text-xl font-light text-white/90 mb-4 tracking-wide">{data.experiences?.[0]?.jobTitle || 'Professional Title'}</div>
        <div className="grid grid-cols-2 gap-2 text-xs font-medium text-white/80">
          {data.email && <div>{data.email}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
          {data.linkedIn && <div>{data.linkedIn}</div>}
          {data.bloodGroup && <div>Blood Group: {data.bloodGroup}</div>}
        </div>
      </div>
    </div>
    
    <div className="flex flex-1">
      <div className="w-1/3 p-8 bg-gray-50 border-r border-gray-200 flex flex-col gap-8">
        {data.skills && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Skills</h2>
            <div className="space-y-2 text-sm text-gray-600 font-medium">
              {data.skills.split(',').map((skill, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--theme-accent, #2563eb)' }} />
                  {skill.trim()}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.educations && data.educations.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Education</h2>
            <div className="space-y-4">
              {data.educations.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-sm text-gray-900 leading-snug">{edu.degree}</div>
                  {edu.major && <div className="text-xs text-gray-600 mt-0.5">{edu.major}</div>}
                  <div className="text-xs font-semibold mt-1.5" style={{ color: 'var(--theme-accent, #2563eb)' }}>{edu.university}</div>
                  <div className="text-[10px] font-bold text-gray-400 mt-0.5">{edu.gradDate}</div>
                </div>
              ))}
            </div>
          </section>
        )}
        
        {data.languages && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Languages</h2>
            <MarkdownText content={data.languages} className="text-sm leading-relaxed text-gray-600 font-medium" />
          </section>
        )}
      </div>

      <div className="w-2/3 p-8 flex flex-col gap-8">
        {data.summary && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Profile</h2>
            <MarkdownText content={data.summary} className="text-sm leading-relaxed text-gray-700" />
          </section>
        )}

        {data.experiences && data.experiences.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-5 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Experience</h2>
            <div className="space-y-6">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-gray-200">
                  <div className="absolute w-3 h-3 rounded-full bg-white border-2 -left-[7px] top-1" style={{ borderColor: 'var(--theme-accent, #2563eb)' }} />
                  <div className="flex justify-between items-baseline mb-1">
                    <div className="font-bold text-base text-gray-900">{exp.jobTitle}</div>
                    <div className="text-xs font-bold text-gray-400">{exp.jobDates}</div>
                  </div>
                  <div className="text-sm font-bold mb-2" style={{ color: 'var(--theme-accent, #2563eb)' }}>
                    {exp.company} <span className="text-gray-400 font-normal">| {exp.jobLocation}</span>
                  </div>
                  <MarkdownText content={exp.experienceDesc} className="text-sm leading-relaxed text-gray-700" />
                </div>
              ))}
            </div>
          </section>
        )}
        
        {data.projects && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 border-b-2 pb-2" style={{ borderColor: 'var(--theme-accent, #2563eb)' }}>Projects</h2>
            <MarkdownText content={data.projects} className="text-sm leading-relaxed text-gray-700" />
          </section>
        )}
      </div>
    </div>
  </div>
);
`;

content += '\n' + newTemplates;
fs.writeFileSync(templatesPath, content);
console.log('Added new templates');
