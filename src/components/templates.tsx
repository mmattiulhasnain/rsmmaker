import MarkdownText from './MarkdownText';
import { Experience, Education, ResumeData } from '../types';

export const MinimalLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col">
    <div className="border-b-2 border-slate-900 pb-4 mb-6">
      <h1 className="text-4xl font-serif font-black uppercase tracking-tighter text-slate-900 mb-2">{data.fullName || 'Your Name'}</h1>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-widest font-semibold text-slate-500">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>• {data.phone}</span>}
        {data.location && <span>• {data.location}</span>}
        {data.linkedIn && <span>• {data.linkedIn}</span>}
      </div>
    </div>

    <div className="flex flex-col gap-6 flex-1">
      {data.summary && (
        <div className="flex gap-4">
          <div className="w-24 h-0.5 bg-theme-accent mt-2"></div>
          <div className="flex-1">
            <h3 className="text-[8px] text-theme-accent font-bold uppercase tracking-widest mb-1">Professional Summary</h3>
            <MarkdownText content={data.summary} className="text-[9px] text-slate-600 leading-relaxed italic" />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Personal Details</h3>
          <ul className="text-[8px] text-slate-700 space-y-1">
            {data.dob && (
              <li className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold">Born</span> 
                <span>{data.dob}</span>
              </li>
            )}
            {data.location && (
              <li className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold">City</span> 
                <span>{data.location}</span>
              </li>
            )}
            {data.bloodGroup && (
              <li className="flex justify-between border-b border-slate-100 pb-1">
                <span className="font-semibold">Blood Group</span> 
                <span>{data.bloodGroup}</span>
              </li>
            )}
          </ul>
        </div>
        
        <div>
          <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Education</h3>
          <div className="space-y-3">
            {data.educations.map((edu) => (
              <ul key={edu.id} className="text-[8px] text-slate-700 space-y-1">
                {edu.degree && (
                  <li className="flex justify-between border-b border-slate-100 pb-1">
                    <span className="font-semibold">Degree</span> 
                    <span className="truncate max-w-[120px] text-right" title={edu.degree}>{edu.degree}</span>
                  </li>
                )}
                {edu.major && (
                  <li className="flex justify-between border-b border-slate-100 pb-1">
                    <span className="font-semibold">Major</span> 
                    <span>{edu.major}</span>
                  </li>
                )}
                {edu.university && (
                  <li className="flex justify-between border-b border-slate-100 pb-1">
                    <span className="font-semibold">Institution</span> 
                    <span className="truncate max-w-[120px] text-right" title={edu.university}>{edu.university}</span>
                  </li>
                )}
                {edu.gradDate && (
                  <li className="flex justify-between border-b border-slate-100 pb-1">
                    <span className="font-semibold">Graduated</span> 
                    <span>{edu.gradDate}</span>
                  </li>
                )}
                {edu.gpa && (
                  <li className="flex justify-between border-b border-slate-100 pb-1">
                    <span className="font-semibold">GPA/Grades</span> 
                    <span>{edu.gpa}</span>
                  </li>
                )}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {data.skills && (
        <div>
          <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Core Stack & Skills</h3>
          <div className="flex flex-wrap gap-1">
            {data.skills.split(',').map((skill, i) => (
              <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-800 text-[6px] font-bold rounded uppercase">
                {skill.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.experiences.length > 0 && data.experiences[0].jobTitle && (
        <div className="mt-4 border-l-2 border-slate-900 pl-4">
          <h3 className="text-[8px] text-slate-900 font-bold uppercase tracking-widest mb-2">Work Experience</h3>
          {data.experiences.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <p className="text-[8px] font-bold text-slate-800">{exp.jobTitle} &bull; {exp.company}</p>
              </div>
              <div className="flex items-center justify-between text-[7px] text-slate-400 mb-1">
                <span>{exp.jobDates}</span>
                <span>{exp.jobLocation}</span>
              </div>
              <MarkdownText content={exp.experienceDesc} className="text-[8px] text-slate-600 leading-snug  mt-1" />
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mt-2">
        {data.projects && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Projects</h3>
            <MarkdownText content={data.projects} className="text-[8px] text-slate-700 leading-relaxed" />
          </div>
        )}
        {data.certifications && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Certifications</h3>
            <MarkdownText content={data.certifications} className="text-[8px] text-slate-700 leading-relaxed" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2">
        {data.languages && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Languages</h3>
            <p className="text-[8px] text-slate-700 leading-relaxed">{data.languages}</p>
          </div>
        )}
        {data.hobbies && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Hobbies & Interests</h3>
            <p className="text-[8px] text-slate-700 leading-relaxed">{data.hobbies}</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2">
        {data.references && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">References</h3>
            <MarkdownText content={data.references} className="text-[8px] text-slate-700 leading-relaxed" />
          </div>
        )}
        {data.awards && (
          <div>
            <h3 className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mb-2">Awards & Honors</h3>
            <MarkdownText content={data.awards} className="text-[8px] text-slate-700 leading-relaxed" />
          </div>
        )}
      </div>

      <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-end">
        <div className="text-[6px] text-slate-300 font-mono">Generated by RSM Maker v1.0</div>
        <div className="w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center">
          <span className="text-[8px] text-white font-serif italic">{data.fullName?.charAt(0) || 'R'}</span>
        </div>
      </div>
    </div>
  </div>
);

export const ClassicLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif">
    <div className="text-center border-b-2 border-slate-300 pb-6 mb-8">
      <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2 tracking-wide">{data.fullName || 'Your Name'}</h1>
      
      <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 font-sans">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>| {data.phone}</span>}
        {data.location && <span>| {data.location}</span>}
        {data.linkedIn && <span>| {data.linkedIn}</span>}
        {data.bloodGroup && <span>| BG: {data.bloodGroup}</span>}
      </div>
    </div>

    <div className="flex flex-col gap-6 flex-1">
      {data.summary && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Professional Summary</h2>
          <MarkdownText content={data.summary} className="text-xs text-slate-800 leading-relaxed font-sans" />
        </div>
      )}

      {data.experiences.length > 0 && data.experiences[0].jobTitle && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Work Experience</h2>
          {data.experiences.map(exp => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-sans">{exp.jobTitle}</h3>
                  <h4 className="text-xs font-semibold text-slate-700 font-sans italic">{exp.company}</h4>
                </div>
                <div className="text-[10px] text-slate-500 font-sans text-right shrink-0 ml-4 w-32">
                  <div className="font-semibold">{exp.jobDates}</div>
                  <div>{exp.jobLocation}</div>
                </div>
              </div>
              <div className="mt-2 font-sans">
                <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-700 leading-relaxed" />
              </div>
            </div>
          ))}
        </div>
      )}

      {data.educations.length > 0 && data.educations[0].university && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Education</h2>
          {data.educations.map(edu => (
            <div key={edu.id} className="flex justify-between items-baseline font-sans mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{edu.university}</h3>
                <p className="text-xs text-slate-700 italic">{edu.degree}, {edu.major}{edu.gpa && `, GPA: ${edu.gpa}`}</p>
              </div>
              <div className="text-[10px] text-slate-500 text-right shrink-0 w-32">
                <div className="font-semibold">{edu.gradDate}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-8">
        {data.projects && (
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Projects</h2>
            <div className="font-sans">
              <MarkdownText content={data.projects} className="text-xs text-slate-800 leading-relaxed" />
            </div>
          </div>
        )}
        {data.certifications && (
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Certifications</h2>
            <div className="font-sans">
              <MarkdownText content={data.certifications} className="text-xs text-slate-800 leading-relaxed" />
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-8 mt-6">
        {data.references && (
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">References</h2>
            <div className="font-sans">
              <MarkdownText content={data.references} className="text-xs text-slate-800 leading-relaxed" />
            </div>
          </div>
        )}
        {data.awards && (
          <div className="flex-1">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Awards & Honors</h2>
            <div className="font-sans">
              <MarkdownText content={data.awards} className="text-xs text-slate-800 leading-relaxed" />
            </div>
          </div>
        )}
      </div>

      {data.skills && (
        <div>
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Skills</h2>
          <div className="font-sans">
            <p className="text-xs text-slate-800 leading-relaxed">{data.skills}</p>
          </div>
        </div>
      )}

    </div>
  </div>
);

export const ModernLayout = ({ data }: { data: ResumeData }) => (
  <div className="flex h-full min-h-[297mm] print:h-auto print:min-h-0">
    {/* Sidebar */}
    <div className="w-1/3 bg-slate-900 text-slate-200 p-8 flex flex-col gap-8 print:h-auto">
      <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center border-4 border-slate-700 self-center mt-4 overflow-hidden shrink-0">
        {data.profileImage ? (
          <img src={data.profileImage} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <span className="text-3xl font-bold text-white">{data.fullName?.charAt(0) || 'R'}</span>
        )}
      </div>
      
      <div>
        <h3 className="text-[10px] text-theme-accent/80 font-bold uppercase tracking-widest mb-3 border-b border-slate-700 pb-2">Contact</h3>
        <div className="flex flex-col gap-2 text-[9px]">
          {data.email && <div className="break-all">{data.email}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
          {data.linkedIn && <div className="break-all">{data.linkedIn}</div>}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] text-theme-accent/80 font-bold uppercase tracking-widest mb-3 border-b border-slate-700 pb-2">Education</h3>
        <div className="flex flex-col gap-4 text-[9px]">
          {data.educations.map(edu => (
            <div key={edu.id}>
              <div className="font-bold text-white">{edu.degree}</div>
              <div>{edu.major}</div>
              <div className="text-slate-400">{edu.university}</div>
              <div className="text-slate-500 italic mt-1">{edu.gradDate}</div>
              {edu.gpa && <div className="text-theme-accent/40 font-bold mt-1">GPA: {edu.gpa}</div>}
            </div>
          ))}
        </div>
      </div>

      {data.skills && (
        <div>
          <h3 className="text-[10px] text-theme-accent/80 font-bold uppercase tracking-widest mb-3 border-b border-slate-700 pb-2">Skills</h3>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.split(',').map((skill, i) => (
              <span key={i} className="px-2 py-1 bg-slate-800 text-slate-300 text-[8px] rounded uppercase font-bold">
                {skill.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.languages && (
        <div>
          <h3 className="text-[10px] text-theme-accent/80 font-bold uppercase tracking-widest mb-3 border-b border-slate-700 pb-2">Languages</h3>
          <div className="text-[9px] leading-relaxed text-slate-300 whitespace-pre-wrap">{data.languages}</div>
        </div>
      )}

      {data.bloodGroup && (
        <div>
          <h3 className="text-[10px] text-theme-accent/80 font-bold uppercase tracking-widest mb-3 border-b border-slate-700 pb-2">Bio</h3>
          <div className="text-[9px] text-slate-300">Blood Group: <span className="font-bold text-white">{data.bloodGroup}</span></div>
        </div>
      )}

    </div>

    {/* Main Content */}
    <div className="w-2/3 bg-white p-10 flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-black text-slate-900 mb-1">{data.fullName || 'Your Name'}</h1>
        <div className="text-sm font-medium text-theme-accent tracking-wide uppercase mt-2">Professional</div>
      </div>

      {data.summary && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-3">
            <div className="w-6 h-0.5 bg-theme-accent"></div> Profile
          </h2>
          <MarkdownText content={data.summary} className="text-[10px] text-slate-600 leading-relaxed" />
        </div>
      )}

      {data.experiences.length > 0 && data.experiences[0].jobTitle && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5 bg-theme-accent"></div> Experience
          </h2>
          
          <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-6">
            {data.experiences.map(exp => (
              <div key={exp.id} className="relative">
                <div className="absolute w-2 h-2 bg-theme-accent rounded-full -left-[20.5px] top-1"></div>
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-slate-900">{exp.jobTitle}</h3>
                  <div className="text-xs font-semibold text-slate-700">{exp.company}</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">{exp.jobDates} • {exp.jobLocation}</div>
                </div>
                <MarkdownText content={exp.experienceDesc} className="text-[10px] text-slate-600 leading-relaxed" />
              </div>
            ))}
          </div>
        </div>
      )}

      {(data.projects || data.certifications || data.references || data.awards) && (
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
            <div className="w-6 h-0.5 bg-theme-accent"></div> Additional
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {data.projects && (
              <div>
                <h3 className="text-[10px] text-slate-800 font-bold uppercase tracking-widest mb-1">Projects</h3>
                <MarkdownText content={data.projects} className="text-[9px] text-slate-600 leading-relaxed" />
              </div>
            )}
            {data.certifications && (
              <div>
                <h3 className="text-[10px] text-slate-800 font-bold uppercase tracking-widest mb-1">Certifications</h3>
                <MarkdownText content={data.certifications} className="text-[9px] text-slate-600 leading-relaxed" />
              </div>
            )}
            {data.references && (
              <div>
                <h3 className="text-[10px] text-slate-800 font-bold uppercase tracking-widest mb-1">References</h3>
                <MarkdownText content={data.references} className="text-[9px] text-slate-600 leading-relaxed" />
              </div>
            )}
            {data.awards && (
              <div>
                <h3 className="text-[10px] text-slate-800 font-bold uppercase tracking-widest mb-1">Awards & Honors</h3>
                <MarkdownText content={data.awards} className="text-[9px] text-slate-600 leading-relaxed" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
);

export const ElegantLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif bg-[#FAFAFA]">
    <div className="border-b-[1px] border-slate-300 pb-8 mb-8 flex items-end justify-between">
      <div>
        <h1 className="text-5xl font-serif text-slate-900 tracking-tight mb-2">{data.fullName || 'Your Name'}</h1>
        <div className="text-sm text-slate-500 italic">{data.experiences[0]?.jobTitle}</div>
      </div>
      <div className="text-right text-[10px] text-slate-600 space-y-1">
        {data.email && <div>{data.email}</div>}
        {data.phone && <div>{data.phone}</div>}
        {data.location && <div>{data.location}</div>}
        {data.linkedIn && <div>{data.linkedIn}</div>}
      </div>
    </div>

    <div className="flex gap-12">
      <div className="w-1/3 flex flex-col gap-8">
        {data.skills && (
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-[1px] border-slate-200 pb-2 mb-3">Expertise</h2>
            <div className="text-xs text-slate-700 leading-relaxed space-y-1">
              {data.skills.split(',').map((s, i) => <div key={i}>• {s.trim()}</div>)}
            </div>
          </div>
        )}
        
        {data.educations.length > 0 && data.educations[0].university && (
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-[1px] border-slate-200 pb-2 mb-3">Education</h2>
            <div className="space-y-4">
              {data.educations.map(edu => (
                <div key={edu.id}>
                  <div className="text-xs font-bold text-slate-800">{edu.degree}</div>
                  <div className="text-[10px] text-slate-600">{edu.major}</div>
                  <div className="text-[10px] text-slate-500 italic mt-1">{edu.university}</div>
                  <div className="text-[10px] text-slate-400">{edu.gradDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(data.languages || data.hobbies) && (
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-[1px] border-slate-200 pb-2 mb-3">Personal</h2>
            {data.languages && <div className="text-[10px] text-slate-700 mb-2"><span className="font-bold">Languages:</span> {data.languages}</div>}
            {data.hobbies && <div className="text-[10px] text-slate-700"><span className="font-bold">Interests:</span> {data.hobbies}</div>}
          </div>
        )}
      </div>

      <div className="w-2/3 flex flex-col gap-8">
        {data.summary && (
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-[1px] border-slate-200 pb-2 mb-3">Profile</h2>
            <MarkdownText content={data.summary} className="text-xs text-slate-700 leading-loose" />
          </div>
        )}

        {data.experiences.length > 0 && data.experiences[0].jobTitle && (
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b-[1px] border-slate-200 pb-2 mb-3">Experience</h2>
            <div className="space-y-6">
              {data.experiences.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-bold text-slate-800">{exp.jobTitle}</h3>
                    <span className="text-[10px] text-slate-500 italic">{exp.jobDates}</span>
                  </div>
                  <div className="flex justify-between items-baseline mb-2 text-[11px] text-slate-600">
                    <span>{exp.company}</span>
                    <span>{exp.jobLocation}</span>
                  </div>
                  <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-700 leading-relaxed" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);

export const TechLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-10 h-full print:h-auto flex flex-col font-mono bg-white text-slate-800">
    <div className="border-b-4 border-emerald-500 pb-4 mb-6">
      <h1 className="text-4xl font-black uppercase text-slate-900 tracking-tighter mb-1">&gt; {data.fullName || 'User'}</h1>
      <div className="flex gap-4 text-[10px] text-slate-500">
        {data.email && <span>email: {data.email}</span>}
        {data.phone && <span>tel: {data.phone}</span>}
        {data.linkedIn && <span>url: {data.linkedIn}</span>}
      </div>
    </div>

    <div className="flex flex-col gap-6 flex-1">
      {data.summary && (
        <div className="bg-slate-50 p-4 border border-slate-200">
          <div className="text-[10px] font-bold text-emerald-600 uppercase mb-2">/* SUMMARY */</div>
          <MarkdownText content={data.summary} className="text-xs text-slate-700 leading-relaxed" />
        </div>
      )}

      {data.skills && (
        <div>
          <div className="text-[10px] font-bold text-emerald-600 uppercase mb-2">/* SKILLS_MATRIX */</div>
          <div className="flex flex-wrap gap-2">
            {data.skills.split(',').map((skill, i) => (
              <span key={i} className="px-2 py-1 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded">
                {skill.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.experiences.length > 0 && data.experiences[0].jobTitle && (
        <div>
          <div className="text-[10px] font-bold text-emerald-600 uppercase mb-3">/* EXPERIENCE_LOG */</div>
          <div className="space-y-4">
            {data.experiences.map(exp => (
              <div key={exp.id} className="border-l-2 border-emerald-200 pl-4">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{exp.jobTitle}</h3>
                  <span className="text-[10px] text-emerald-600">@ {exp.company}</span>
                </div>
                <div className="text-[9px] text-slate-500 mb-2">[{exp.jobDates}] | [{exp.jobLocation}]</div>
                <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-700 leading-relaxed" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-8 mt-4">
        {data.educations.length > 0 && data.educations[0].university && (
          <div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase mb-3">/* EDUCATION_LOG */</div>
            <div className="space-y-3">
              {data.educations.map(edu => (
                <div key={edu.id}>
                  <div className="font-bold text-sm text-slate-800">{edu.degree}</div>
                  <div className="text-xs text-slate-600">{edu.major}</div>
                  <div className="text-[10px] text-slate-500">{edu.university} | {edu.gradDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {(data.projects || data.certifications) && (
          <div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase mb-3">/* MISC_LOG */</div>
            {data.projects && (
              <div className="mb-2">
                <span className="font-bold text-xs text-slate-800">Projects:</span>
                <MarkdownText content={data.projects} className="text-[10px] text-slate-600 leading-relaxed" />
              </div>
            )}
            {data.certifications && (
              <div>
                <span className="font-bold text-xs text-slate-800">Certs:</span>
                <MarkdownText content={data.certifications} className="text-[10px] text-slate-600 leading-relaxed" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
);

export const CreativeLayout = ({ data }: { data: ResumeData }) => (
  <div className="flex flex-col h-full print:h-auto font-sans bg-[#FFFCF8]">
    <div className="p-12 pb-8 bg-rose-500 text-white rounded-br-[80px] flex items-center gap-6">
      {data.profileImage && (
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-rose-300 shrink-0">
          <img src={data.profileImage} alt="Profile" className="w-full h-full object-cover" />
        </div>
      )}
      <div>
        <h1 className="text-5xl font-black tracking-tight mb-3">{data.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-xs font-medium text-rose-100">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
          {data.linkedIn && <span>{data.linkedIn}</span>}
        </div>
      </div>
    </div>

    <div className="p-12 flex-1 flex flex-col gap-8">
      {data.summary && (
        <div className="relative">
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-rose-200 rounded-full"></div>
          <h2 className="text-sm font-bold text-rose-600 uppercase tracking-widest mb-2">About Me</h2>
          <MarkdownText content={data.summary} className="text-sm text-slate-700 leading-relaxed font-medium" />
        </div>
      )}

      <div className="flex gap-12">
        <div className="flex-1 space-y-8">
          {data.experiences.length > 0 && data.experiences[0].jobTitle && (
            <div>
              <h2 className="text-sm font-bold text-rose-600 uppercase tracking-widest mb-4">Experience</h2>
              <div className="space-y-6">
                {data.experiences.map(exp => (
                  <div key={exp.id}>
                    <h3 className="text-sm font-bold text-slate-900">{exp.jobTitle}</h3>
                    <div className="text-xs font-bold text-rose-500 mb-1">{exp.company}</div>
                    <div className="text-[10px] font-semibold text-slate-400 mb-2">{exp.jobDates} • {exp.jobLocation}</div>
                    <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-600 leading-relaxed" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-1/3 space-y-8">
          {data.educations.length > 0 && data.educations[0].university && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-4">Education</h2>
              <div className="space-y-4">
                {data.educations.map(edu => (
                  <div key={edu.id}>
                    <h3 className="text-xs font-bold text-slate-800">{edu.degree}</h3>
                    <div className="text-[10px] font-medium text-slate-500 mt-1">{edu.university}</div>
                    <div className="text-[10px] text-slate-400 italic mt-0.5">{edu.gradDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.skills && (
            <div>
              <h2 className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.split(',').map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-bold rounded-full">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

export const ExecutiveLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif bg-white border-8 border-slate-900">
    <div className="text-center pb-8 border-b border-slate-300">
      <h1 className="text-4xl font-serif text-slate-900 tracking-widest uppercase mb-4">{data.fullName || 'Your Name'}</h1>
      <div className="flex justify-center items-center gap-3 text-[9px] uppercase tracking-widest font-semibold text-slate-600">
        {data.email && <span>{data.email}</span>}
        {data.phone && <><span className="text-slate-300">•</span><span>{data.phone}</span></>}
        {data.location && <><span className="text-slate-300">•</span><span>{data.location}</span></>}
        {data.linkedIn && <><span className="text-slate-300">•</span><span>{data.linkedIn}</span></>}
      </div>
    </div>

    <div className="py-8 flex-1 flex flex-col gap-8">
      {data.summary && (
        <div className="text-center px-12">
          <MarkdownText content={data.summary} className="text-xs text-slate-700 leading-loose italic" />
        </div>
      )}

      {data.experiences.length > 0 && data.experiences[0].jobTitle && (
        <div>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest whitespace-nowrap">Professional Experience</h2>
            <div className="h-px bg-slate-200 w-full"></div>
          </div>
          <div className="space-y-8">
            {data.experiences.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-end border-b border-slate-100 pb-2 mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{exp.jobTitle}</h3>
                    <div className="text-xs font-medium text-slate-600 mt-1">{exp.company}</div>
                  </div>
                  <div className="text-[10px] text-slate-500 font-sans uppercase tracking-wider text-right">
                    <div>{exp.jobDates}</div>
                    <div>{exp.jobLocation}</div>
                  </div>
                </div>
                <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-700 leading-relaxed  font-sans" />
              </div>
            ))}
          </div>
        </div>
      )}

      {data.educations.length > 0 && data.educations[0].university && (
        <div>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest whitespace-nowrap">Education</h2>
            <div className="h-px bg-slate-200 w-full"></div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {data.educations.map(edu => (
              <div key={edu.id}>
                <h3 className="text-xs font-bold text-slate-900">{edu.degree}</h3>
                <div className="text-[10px] text-slate-600 font-sans mt-1">{edu.university} • {edu.gradDate}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

export const ProfessionalLayout = ({ data }: { data: ResumeData }) => {
  const accentColor = data.themeColor || '#4f46e5'; // Default theme-accent

  return (
    <div className="flex flex-col h-full print:h-auto font-sans bg-white">
      {/* Header */}
      <div 
        className="p-10 text-white flex justify-between items-end"
        style={{ backgroundColor: accentColor }}
      >
        <div>
          <h1 className="text-5xl font-black tracking-tight mb-2">{data.fullName || 'Your Name'}</h1>
          <div className="flex flex-wrap gap-6 text-[11px] font-medium opacity-90 mt-2">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>{data.location}</span>}
            {data.linkedIn && <span>{data.linkedIn}</span>}
          </div>
        </div>
        {data.profileImage && (
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 shrink-0 mb-2">
            <img src={data.profileImage} alt="Profile" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <div className="flex flex-1 print:h-auto">
        {/* Left Column - Main Content */}
        <div className="w-2/3 p-10 flex flex-col gap-8">
          {data.summary && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-3 border-b-2 pb-1" style={{ borderColor: accentColor }}>Profile</h2>
              <MarkdownText content={data.summary} className="text-xs text-slate-700 leading-relaxed" />
            </div>
          )}

          {data.experiences.length > 0 && data.experiences[0].jobTitle && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 border-b-2 pb-1" style={{ borderColor: accentColor }}>Professional Experience</h2>
              <div className="space-y-6">
                {data.experiences.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-sm font-bold text-slate-900">{exp.jobTitle}</h3>
                      <div className="text-[10px] font-bold" style={{ color: accentColor }}>{exp.jobDates}</div>
                    </div>
                    <div className="flex justify-between items-baseline mb-2 text-[11px] text-slate-600 font-medium">
                      <span>{exp.company}</span>
                      <span>{exp.jobLocation}</span>
                    </div>
                    <MarkdownText content={exp.experienceDesc} className="text-xs text-slate-700 leading-relaxed" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="w-1/3 bg-slate-50 p-8 flex flex-col gap-8 border-l border-slate-200">
          {data.skills && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3 pb-1 border-b" style={{ borderColor: accentColor }}>Skills</h2>
              <div className="flex flex-col gap-1 text-xs text-slate-700">
                {data.skills.split(',').map((skill, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }}></div>
                    {skill.trim()}
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.educations.length > 0 && data.educations[0].university && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 pb-1 border-b" style={{ borderColor: accentColor }}>Education</h2>
              <div className="space-y-4">
                {data.educations.map(edu => (
                  <div key={edu.id}>
                    <div className="text-xs font-bold text-slate-900 leading-tight">{edu.degree}</div>
                    {edu.major && <div className="text-[10px] text-slate-700 mt-0.5">{edu.major}</div>}
                    <div className="text-[10px] font-medium mt-1" style={{ color: accentColor }}>{edu.university}</div>
                    <div className="text-[10px] text-slate-500 italic">{edu.gradDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(data.languages || data.certifications) && (
            <div>
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3 pb-1 border-b" style={{ borderColor: accentColor }}>Additional</h2>
              <div className="space-y-4">
                {data.certifications && (
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Certifications</div>
                    <div className="text-xs text-slate-700 leading-relaxed mt-1 whitespace-pre-wrap"></div>
                  </div>
                )}
                {data.languages && (
                  <div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">Languages</div>
                    <div className="text-xs text-slate-700 leading-relaxed mt-1 whitespace-pre-wrap">{data.languages}</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const PremiumDesertLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col bg-[#FDFBF7] text-[#4A3B32]">
    <div className="flex items-center gap-8 mb-10 border-b border-[#D4C3B3] pb-10">
      {data.profileImage && (
        <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-[#E8DFD5] shadow-lg">
          <img src={data.profileImage} alt={data.fullName} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex-1">
        <h1 className="text-5xl font-serif text-[#2C2119] mb-4 tracking-tight">{data.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#8B7355] uppercase tracking-wider">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>• {data.phone}</span>}
          {data.location && <span>• {data.location}</span>}
          {data.linkedIn && <span>• {data.linkedIn}</span>}
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-12 flex-1">
      <div className="col-span-2 space-y-8">
        {data.summary && (
          <section>
            <h3 className="text-sm font-bold text-[#D4C3B3] uppercase tracking-[0.2em] mb-4 border-b border-[#E8DFD5] pb-2">Profile</h3>
            <MarkdownText content={data.summary} className="text-[11px] leading-relaxed text-[#5C4D42]" />
          </section>
        )}
        {data.experiences.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-[#D4C3B3] uppercase tracking-[0.2em] mb-4 border-b border-[#E8DFD5] pb-2">Experience</h3>
            <div className="space-y-6">
              {data.experiences.map((exp: Experience, i) => exp.jobTitle && (
                <div key={i} className="relative pl-4 border-l-2 border-[#E8DFD5]">
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#8B7355]"></div>
                  <h4 className="font-bold text-[#2C2119] text-sm">{exp.jobTitle}</h4>
                  <div className="flex justify-between items-center text-[10px] text-[#8B7355] font-semibold mb-2 uppercase tracking-wide">
                    <span>{exp.company}</span>
                    <span>{exp.jobDates}</span>
                  </div>
                  <MarkdownText content={exp.experienceDesc} className="text-[10px] leading-relaxed text-[#5C4D42]" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
      <div className="space-y-8">
        {data.skills && (
          <section>
            <h3 className="text-sm font-bold text-[#D4C3B3] uppercase tracking-[0.2em] mb-4 border-b border-[#E8DFD5] pb-2">Skills</h3>
            <div className="flex flex-col gap-2">
              {data.skills.split(',').map((s, i) => (
                <span key={i} className="text-[10px] font-semibold text-[#5C4D42] uppercase tracking-wider bg-[#E8DFD5] px-3 py-1.5 rounded-sm">{s.trim()}</span>
              ))}
            </div>
          </section>
        )}
        {data.educations.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-[#D4C3B3] uppercase tracking-[0.2em] mb-4 border-b border-[#E8DFD5] pb-2">Education</h3>
            <div className="space-y-4">
              {data.educations.map((edu: Education, i) => edu.university && (
                <div key={i}>
                  <h4 className="font-bold text-[#2C2119] text-xs">{edu.degree}</h4>
                  <p className="text-[10px] text-[#8B7355] font-semibold uppercase tracking-wide my-1">{edu.university}</p>
                  <p className="text-[9px] text-[#A6937A]">{edu.gradDate}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  </div>
);

export const PremiumGalaxyLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col bg-[#0F111A] text-slate-300 relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-theme-accent/20/40 via-[#0F111A] to-[#0F111A] pointer-events-none"></div>
    <div className="relative z-10 flex flex-col items-center text-center mb-10 pb-10 border-b border-theme-accent/20">
      {data.profileImage && (
        <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-2 border-theme-accent/80/50 shadow-[0_0_20px_rgba(129,140,248,0.2)]">
          <img src={data.profileImage} alt={data.fullName} className="w-full h-full object-cover" />
        </div>
      )}
      <h1 className="text-5xl font-sans font-black tracking-tighter text-white mb-4 shadow-theme-accent/50 drop-shadow-md">{data.fullName || 'Your Name'}</h1>
      <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-theme-accent/40">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>• {data.phone}</span>}
        {data.location && <span>• {data.location}</span>}
        {data.linkedIn && <span>• {data.linkedIn}</span>}
      </div>
    </div>
    <div className="relative z-10 flex flex-col gap-8 flex-1">
      {data.summary && (
        <section className="bg-white/[0.03] p-6 rounded-2xl border border-white/10">
          <MarkdownText content={data.summary} className="text-xs leading-relaxed text-theme-accent/10/80 text-center italic" />
        </section>
      )}
      <div className="grid grid-cols-2 gap-8">
        {data.experiences.length > 0 && (
          <section className="space-y-6">
            <h3 className="text-xs font-bold text-theme-accent/80 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-theme-accent/80"></span> Experience
            </h3>
            <div className="space-y-6">
              {data.experiences.map((exp: Experience, i) => exp.jobTitle && (
                <div key={i} className="bg-black/20 p-5 rounded-xl border border-theme-accent/10 hover:border-theme-accent/30 transition-colors">
                  <h4 className="font-bold text-white text-sm mb-1">{exp.jobTitle}</h4>
                  <div className="text-[10px] text-theme-accent/40 font-semibold mb-3">{exp.company} | {exp.jobDates}</div>
                  <MarkdownText content={exp.experienceDesc} className="text-[10px] leading-relaxed text-slate-400" />
                </div>
              ))}
            </div>
          </section>
        )}
        <div className="space-y-8">
          {data.skills && (
            <section>
              <h3 className="text-xs font-bold text-theme-accent/80 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-theme-accent/80"></span> Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.split(',').map((s, i) => (
                  <span key={i} className="text-[10px] font-semibold text-white bg-theme-accent/20 border border-theme-accent/30 px-3 py-1.5 rounded-full">{s.trim()}</span>
                ))}
              </div>
            </section>
          )}
          {data.educations.length > 0 && (
            <section>
              <h3 className="text-xs font-bold text-theme-accent/80 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-theme-accent/80"></span> Education
              </h3>
              <div className="space-y-4">
                {data.educations.map((edu: Education, i) => edu.university && (
                  <div key={i} className="bg-black/20 p-4 rounded-xl border border-theme-accent/10">
                    <h4 className="font-bold text-white text-xs">{edu.degree}</h4>
                    <p className="text-[10px] text-theme-accent/40 my-1">{edu.university}</p>
                    <p className="text-[9px] text-slate-500">{edu.gradDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  </div>
);

export const PremiumWhiteLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col bg-white text-slate-800">
    <div className="flex flex-col items-center text-center mb-10 pb-8 border-b-2 border-slate-100">
      {data.profileImage && (
        <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border border-slate-200 shadow-sm">
          <img src={data.profileImage} alt={data.fullName} className="w-full h-full object-cover" />
        </div>
      )}
      <h1 className="text-4xl font-sans font-light tracking-widest text-slate-900 mb-3 uppercase">{data.fullName || 'Your Name'}</h1>
      <div className="flex justify-center gap-3 text-[9px] font-semibold text-slate-400 uppercase tracking-[0.2em]">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>| {data.phone}</span>}
        {data.location && <span>| {data.location}</span>}
      </div>
    </div>
    
    <div className="flex-1 flex flex-col gap-8">
      {data.summary && (
        <MarkdownText content={data.summary} className="text-xs leading-relaxed text-slate-500 text-center max-w-2xl mx-auto" />
      )}

      <div className="grid grid-cols-12 gap-10 mt-4">
        <div className="col-span-8 space-y-8">
          {data.experiences.length > 0 && (
            <section>
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-100 pb-2">Experience</h3>
              <div className="space-y-6">
                {data.experiences.map((exp: Experience, i) => exp.jobTitle && (
                  <div key={i} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-semibold text-slate-800 text-sm">{exp.jobTitle}</h4>
                      <span className="text-[9px] font-medium text-slate-400 uppercase tracking-wider">{exp.jobDates}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium mb-2 uppercase tracking-wide">{exp.company} {exp.jobLocation && `• ${exp.jobLocation}`}</div>
                    <MarkdownText content={exp.experienceDesc} className="text-[11px] leading-relaxed text-slate-600" />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
        
        <div className="col-span-4 space-y-8">
          {data.skills && (
            <section>
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-100 pb-2">Expertise</h3>
              <ul className="space-y-2">
                {data.skills.split(',').map((s, i) => (
                  <li key={i} className="text-[11px] font-medium text-slate-600 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    {s.trim()}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {data.educations.length > 0 && (
            <section>
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-100 pb-2">Education</h3>
              <div className="space-y-4">
                {data.educations.map((edu: Education, i) => edu.university && (
                  <div key={i}>
                    <h4 className="font-semibold text-slate-800 text-[11px]">{edu.degree}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-tight">{edu.university}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">{edu.gradDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  </div>
);

export const ATSFriendlyLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-sans text-black bg-white">
    <div className="text-center pb-4 mb-4 border-b border-black">
      <h1 className="text-2xl font-bold uppercase tracking-widest mb-1">{data.fullName || 'Your Name'}</h1>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>| {data.phone}</span>}
        {data.location && <span>| {data.location}</span>}
        {data.linkedIn && <span>| {data.linkedIn}</span>}
      </div>
    </div>
    
    <div className="flex flex-col gap-4 flex-1">
      {data.summary && (
        <section>
          <h2 className="text-sm font-bold uppercase mb-1 border-b border-black pb-0.5">Professional Summary</h2>
          <MarkdownText content={data.summary} className="text-xs leading-relaxed" />
        </section>
      )}

      {data.experiences && data.experiences.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase mb-2 border-b border-black pb-0.5">Experience</h2>
          <div className="space-y-3">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-0.5">
                  <div className="font-bold text-sm">{exp.jobTitle}</div>
                  <div className="text-xs">{exp.jobDates}</div>
                </div>
                <div className="flex justify-between items-baseline mb-1">
                  <div className="text-xs">{exp.company}</div>
                  <div className="text-xs">{exp.jobLocation}</div>
                </div>
                <MarkdownText content={exp.experienceDesc} className="text-xs leading-relaxed" />
              </div>
            ))}
          </div>
        </section>
      )}

      {data.educations && data.educations.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase mb-2 border-b border-black pb-0.5">Education</h2>
          <div className="space-y-2">
            {data.educations.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <div className="font-bold text-sm">{edu.university}</div>
                  <div className="text-xs">{edu.degree} {edu.major ? `in ${edu.major}` : ''}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs">{edu.gradDate}</div>
                  {edu.gpa && <div className="text-xs">GPA: {edu.gpa}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.skills || data.projects || data.certifications) && (
        <section>
          <h2 className="text-sm font-bold uppercase mb-2 border-b border-black pb-0.5">Additional Information</h2>
          <div className="text-xs space-y-1">
            {data.skills && <div><strong>Skills:</strong> {data.skills}</div>}
            {data.certifications && (
              <div className="flex gap-2">
                <strong>Certifications:</strong>
                <MarkdownText content={data.certifications} className="inline" />
              </div>
            )}
            {data.projects && (
              <div className="flex gap-2 mt-1">
                <strong>Projects:</strong>
                <MarkdownText content={data.projects} />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  </div>
);


export const HarvardLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif text-black bg-white">
    <div className="text-center pb-3 border-b-2 border-black mb-4">
      <h1 className="text-3xl font-normal mb-1">{data.fullName || 'Your Name'}</h1>
      <div className="text-[11px]">
        {data.location && <span>{data.location} </span>}
        {data.phone && <span>• {data.phone} </span>}
        {data.email && <span>• {data.email} </span>}
        {data.linkedIn && <span>• {data.linkedIn}</span>}
      </div>
    </div>
    
    <div className="flex flex-col gap-4 flex-1">
      {data.educations && data.educations.length > 0 && (
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-center mb-2">Education</h2>
          <div className="space-y-3">
            {data.educations.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline font-bold text-xs">
                  <div>{edu.university}</div>
                  <div></div>
                </div>
                <div className="flex justify-between items-baseline text-xs italic">
                  <div>{edu.degree} {edu.major ? `in ${edu.major}` : ''}</div>
                  <div>{edu.gradDate}</div>
                </div>
                {edu.gpa && <div className="text-xs mt-0.5">GPA: {edu.gpa}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.experiences && data.experiences.length > 0 && (
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-center mb-2 mt-2">Experience</h2>
          <div className="space-y-3">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-xs">
                  <div>{exp.company}</div>
                  <div>{exp.jobLocation}</div>
                </div>
                <div className="flex justify-between items-baseline text-xs italic mb-1">
                  <div>{exp.jobTitle}</div>
                  <div>{exp.jobDates}</div>
                </div>
                <MarkdownText content={exp.experienceDesc} className="text-xs leading-relaxed" />
              </div>
            ))}
          </div>
        </section>
      )}
      
      {data.projects && (
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-center mb-2 mt-2">Projects</h2>
          <MarkdownText content={data.projects} className="text-xs leading-relaxed" />
        </section>
      )}

      {(data.skills || data.awards) && (
        <section>
          <h2 className="text-[13px] font-bold uppercase tracking-wide text-center mb-2 mt-2">Skills & Interests</h2>
          <div className="text-xs space-y-1">
            {data.skills && <div><strong>Technical Skills:</strong> {data.skills}</div>}
            {data.awards && (
              <div className="flex gap-2">
                <strong>Honors/Awards:</strong>
                <MarkdownText content={data.awards} className="inline" />
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  </div>
);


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


export const ExecutiveProLayout = ({ data }: { data: ResumeData }) => (
  <div className="p-12 md:p-16 h-full print:h-auto flex flex-col font-serif text-slate-800 bg-white">
    <div className="flex flex-col items-center justify-center text-center pb-8 mb-8 border-b-4" style={{ borderColor: 'var(--theme-accent, #333)' }}>
      {data.profileImage && (
        <img src={data.profileImage} alt="Profile" className="w-28 h-28 rounded-full object-cover mb-4 shadow-lg ring-4" style={{ '--tw-ring-color': 'var(--theme-accent, #ccc)' } as React.CSSProperties} />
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
                    <div className="font-bold text-sm text-slate-900">{edu.degree} {edu.major ? `in ${edu.major}` : ''}</div>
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
