const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

const correctReplacement = `                              style={{ backgroundColor: color }}
                              aria-label={\`Select accent color \${color}\`}
                            />
                          ))}
                          <label className="w-8 h-8 rounded-full border-2 border-dashed border-app-border flex items-center justify-center cursor-pointer hover:border-app-text transition-colors relative overflow-hidden">
                            <input 
                              type="color" 
                              value={data.themeColor || '#4f46e5'} 
                              onChange={(e) => handleChange('themeColor', e.target.value)}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                            />
                            <Palette size={12} className="text-app-text" />
                          </label>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Editor Content End */}

      {/* Preview Panel Start */}
      <div className="flex-1 h-screen overflow-y-auto relative print:h-auto print:overflow-visible">
        
        {/* Print Toolbar */}
        <div className="sticky top-0 z-40 bg-app-panel/80 backdrop-blur-xl border-b border-app-border px-6 py-4 flex justify-between items-center shadow-xl print:hidden">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2.5 rounded-xl bg-app-card text-app-text hover:text-white hover:bg-app-hover border border-app-border transition-all flex items-center gap-2"
                title="Open Sidebar"
              >
                <SidebarIcon size={18} />
              </button>
            )}
            <div className="hidden md:flex items-center gap-2 text-sm text-app-text font-medium bg-app-card px-4 py-2 rounded-xl border border-app-border">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Preview
            </div>
          </div>
          
          <div className="flex gap-3">
            <button 
              onClick={handleReset}
              className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 border border-red-500/20 transition-all font-medium text-sm"
            >
              <RefreshCcw size={16} /> Reset
            </button>
            
            <button 
              onClick={handleExportJSON}
              className="flex items-center gap-2 px-4 py-2 md:py-2.5 rounded-xl bg-app-card text-app-title text-sm font-bold hover:bg-app-hover border border-app-border transition-all"
            >
              <Download size={16} /> <span className="hidden lg:inline">Export JSON</span>
            </button>
            
            <label className="flex items-center gap-2 px-4 py-2 md:py-2.5 rounded-xl bg-app-card text-app-title text-sm font-bold hover:bg-app-hover border border-app-border transition-all cursor-pointer">
              <Upload size={16} /> <span className="hidden lg:inline">Import</span>
              <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            </label>

            <button 
              onClick={() => window.open(window.location.href, '_blank')}
              className="flex items-center gap-2 px-4 py-2 md:py-2.5 rounded-xl bg-app-card text-app-title text-sm font-bold hover:bg-app-hover border border-app-border transition-all"
              title="Open in new tab to fix print issues"
            >
              <FileText size={16} /> <span>Open in New Tab</span>
            </button>

            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-2.5 rounded-xl bg-app-accent text-app-title text-sm font-bold hover:bg-app-accent-hover transition-all shadow-lg shadow-indigo-500/20 border border-indigo-500/50"
            >
              <Printer size={16} /> Print & Export
            </button>
          </div>
        </div>

        {/* Print Hint Overlay */}
        <AnimatePresence>
          {showPrintHint && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-indigo-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-medium border border-indigo-400 print:hidden"
            >
              <Printer size={18} />
              Use "Save as PDF" and enable "Background Graphics" in the print dialog.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Paper Canvas */}
        <div className="p-4 md:p-12 lg:p-16 flex justify-center print:p-0 min-h-max">
          <motion.div 
            layout
            className={\`w-full max-w-[210mm] aspect-[1/1.414] bg-white shadow-2xl shadow-black/50 print:shadow-none print:m-0 rounded-sm relative overflow-hidden shrink-0 print:aspect-auto print:min-h-0 print:max-w-none print:w-auto border border-app-border print:border-none\`}
            style={{`;

// Find where I messed up
// In the current file, it looks like this:
// className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${data.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
//                                           style={{

content = content.replace(/className=\{`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 \$\{data\.themeColor === color \? 'border-white scale-110 shadow-lg' : 'border-transparent'\}`\}\s*style=\{\{/m, 
  "className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${data.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}\n" + correctReplacement
);

fs.writeFileSync(editorPath, content);
console.log('Restored missing UI');
