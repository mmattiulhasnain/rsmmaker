const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

const templatesTabHTML = `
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
                        className={\`flex flex-col text-left p-4 rounded-xl border transition-all \${theme === tpl.id ? 'bg-indigo-500/20 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.2)] scale-[1.02]' : 'bg-app-card border-app-border hover:bg-app-hover'}\`}
                      >
                        <span className="font-bold text-sm text-app-title">{tpl.name}</span>
                        <span className="text-[10px] text-app-text mt-1">{tpl.desc}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}
`;

// Insert it right before {activeTab === 'appearance' && (
content = content.replace(
  "{activeTab === 'appearance' && (",
  templatesTabHTML + "\n              {activeTab === 'appearance' && ("
);

fs.writeFileSync(editorPath, content);
console.log('Added templates tab');
