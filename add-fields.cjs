const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

const additionalFields = `                  <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold tracking-widest text-app-text">Blood Group</label>
                    <input className="sidebar-input" placeholder="Blood Group (e.g., O+)" value={data.bloodGroup || ''} onChange={e => handleChange('bloodGroup', e.target.value)} /></div>`;

content = content.replace(
  `onChange={e => handleChange('dob', e.target.value)} /></div>`,
  `onChange={e => handleChange('dob', e.target.value)} /></div>\n` + additionalFields
);

fs.writeFileSync(editorPath, content);
console.log('Added blood group field');
