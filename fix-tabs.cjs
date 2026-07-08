const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// Change activeTab definition
content = content.replace(
  "useState<'content' | 'appearance'>('content')",
  "useState<'content' | 'templates' | 'appearance'>('content')"
);

// Add Templates button
const buttonsReplacement = `                  onClick={() => setActiveTab('content')} 
                  className={\`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border \${activeTab === 'content' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}\`}
                >
                  Content
                </button>
                <button 
                  onClick={() => setActiveTab('templates')} 
                  className={\`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border \${activeTab === 'templates' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}\`}
                >
                  Templates
                </button>
                <button 
                  onClick={() => setActiveTab('appearance')} 
                  className={\`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all border border-app-border \${activeTab === 'appearance' ? 'bg-indigo-500/20 text-app-title border-indigo-500/30' : 'bg-app-card text-app-text hover:bg-app-hover'}\`}
                >`;

content = content.replace(/onClick=\{\(\) => setActiveTab\('content'\)\}[\s\S]*?onClick=\{\(\) => setActiveTab\('appearance'\)\}[\s\S]*?className=\{`flex-1 py-2 text-\[10px\].*?`\}/, buttonsReplacement);

// We need to move the template selector to the templates tab!
// The template selector is currently in Appearance tab.
const templatesSectionMatch = content.match(/<section>[\s\S]*?<h3[^>]*>Templates<\/h3>[\s\S]*?<\/section>/);

if (templatesSectionMatch) {
  content = content.replace(templatesSectionMatch[0], '');
  content = content.replace(
    "{activeTab === 'appearance' && (",
    "{activeTab === 'templates' && (\n                  " + templatesSectionMatch[0] + "\n                )}\n                {activeTab === 'appearance' && ("
  );
} else {
  // Let's do a more robust string manipulation for the templates section
  console.log("Could not find templates section exactly, will try another way.");
}

fs.writeFileSync(editorPath, content);
console.log('Fixed tabs');
