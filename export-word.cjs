const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

const exportWordFn = `  const handleExportWord = () => {
    const preview = document.getElementById('resume-preview-content');
    if (!preview) return;
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Resume Export</title><style>body { font-family: 'Arial', sans-serif; } * { box-sizing: border-box; }</style></head><body>";
    const footer = "</body></html>";
    const html = header + preview.innerHTML + footer;
    const blob = new Blob(['\\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = \`\${data.fullName.replace(/\\s+/g, '_') || 'Resume'}.doc\`;
    a.click();
    URL.revokeObjectURL(url);
  };`;

// Insert after handleExportJson
content = content.replace(
  "  const handleExportJson = () => {",
  exportWordFn + "\n\n  const handleExportJson = () => {"
);

// Add the Export Word button
const wordBtn = `
            <button 
              onClick={handleExportWord}
              className="flex items-center gap-2 px-4 py-2 md:py-2.5 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-blue-300 border border-blue-500/20 transition-all font-medium text-sm"
              title="Export to MS Word"
            >
              <FileText size={16} /> <span className="hidden lg:inline">Word</span>
            </button>`;

content = content.replace(
  "<RefreshCcw size={16} /> Reset\n            </button>",
  "<RefreshCcw size={16} /> Reset\n            </button>" + wordBtn
);

// Add ID to preview container
content = content.replace(
  '<div className="p-4 md:p-12 lg:p-16 flex justify-center print:p-0 min-h-max">',
  '<div id="resume-preview-content" className="p-4 md:p-12 lg:p-16 flex justify-center print:p-0 min-h-max">'
);

fs.writeFileSync(editorPath, content);
console.log('Added export to word');
