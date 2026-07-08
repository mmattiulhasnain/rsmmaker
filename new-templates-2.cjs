const fs = require('fs');
const path = require('path');

const templatesPath = path.join(__dirname, 'src', 'components', 'templates.tsx');
let content = fs.readFileSync(templatesPath, 'utf8');

const CorporateLayout = `
export const CorporateLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-sans text-gray-800 bg-gray-50 border-t-8" style={{ borderColor: 'var(--theme-accent, #4f46e5)' }}>
    <div className="flex flex-row justify-between items-end pb-6 border-b border-gray-300 mb-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-1">{data.fullName || 'Your Name'}</h1>
        <div className="text-sm font-medium" style={{ color: 'var(--theme-accent, #4f46e5)' }}>{data.experiences?.[0]?.jobTitle || 'Professional Title'}</div>
      </div>
      <div className="text-right text-xs text-gray-500 space-y-0.5">
        {data.email && <div>{data.email}</div>}
        {data.phone && <div>{data.phone}</div>}
        {data.location && <div>{data.location}</div>}
        {data.linkedIn && <div>{data.linkedIn}</div>}
      </div>
    </div>
    
    <div className="flex flex-row gap-8 flex-1">
      <div className="w-2/3 flex flex-col gap-6">
        {data.summary && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">Profile Summary</h2>
            <MarkdownText content={data.summary} className="text-xs leading-relaxed text-gray-600" />
          </section>
        )}

        {data.experiences && data.experiences.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-3">Professional Experience</h2>
            <div className="space-y-5">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <div className="font-bold text-sm text-gray-900">{exp.jobTitle}</div>
                    <div className="text-xs font-semibold text-gray-500">{exp.jobDates}</div>
                  </div>
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="text-xs font-semibold" style={{ color: 'var(--theme-accent, #4f46e5)' }}>{exp.company}</div>
                    <div className="text-xs text-gray-400">{exp.jobLocation}</div>
                  </div>
                  <MarkdownText content={exp.experienceDesc} className="text-xs leading-relaxed text-gray-600" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="w-1/3 flex flex-col gap-6">
        {data.educations && data.educations.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-3">Education</h2>
            <div className="space-y-4">
              {data.educations.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-xs text-gray-900">{edu.degree}</div>
                  {edu.major && <div className="text-xs text-gray-600">{edu.major}</div>}
                  <div className="text-xs font-semibold mt-1" style={{ color: 'var(--theme-accent, #4f46e5)' }}>{edu.university}</div>
                  <div className="flex justify-between mt-0.5">
                    <div className="text-[10px] text-gray-500">{edu.gradDate}</div>
                    {edu.gpa && <div className="text-[10px] text-gray-500">GPA: {edu.gpa}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.skills && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-3">Core Competencies</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.split(',').map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-gray-200 text-gray-700 text-[10px] rounded font-medium">
                  {skill.trim()}
                </span>
              ))}
            </div>
          </section>
        )}

        {data.projects && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">Key Projects</h2>
            <MarkdownText content={data.projects} className="text-xs leading-relaxed text-gray-600" />
          </section>
        )}

        {data.certifications && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-2">Certifications</h2>
            <MarkdownText content={data.certifications} className="text-xs leading-relaxed text-gray-600" />
          </section>
        )}
      </div>
    </div>
  </div>
);
`;

content += '\n' + CorporateLayout;
fs.writeFileSync(templatesPath, content);
console.log('Added Corporate layout');
