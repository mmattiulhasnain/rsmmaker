const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

content = content.replace("                >\n                >\n                  Appearance", "                >\n                  Appearance");

// Let's just use regex to fix it
content = content.replace(/className=\{`flex-1 py-2 text-\[10px\][^`]+`\}\n\s*>\n\s*>\n\s*Appearance/m, 
  "className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border ${activeTab === 'appearance' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}`}\n                >\n                  Appearance"
);

fs.writeFileSync(editorPath, content);
console.log('Fixed >');
