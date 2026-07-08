const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// Replace the inline style font definition
const newStyleStr = `            style={{
              '--font-sans': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--font-serif': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--font-mono': data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif',
              '--theme-accent': data.themeColor || '#4f46e5',
              '--text-scale': data.fontSize === 'sm' ? 0.9 : data.fontSize === 'lg' ? 1.1 : 1,
              padding: data.layoutSpacing === 'compact' ? '0' : data.layoutSpacing === 'spacious' ? '1rem' : '0',
              fontFamily: data.fontFamily === 'serif' ? '"Playfair Display", ui-serif, Georgia, serif' : data.fontFamily === 'mono' ? 'ui-monospace, SFMono-Regular, monospace' : data.fontFamily === 'arial' ? 'Arial, Helvetica, sans-serif' : '"Inter", ui-sans-serif, system-ui, sans-serif'
            } as any}`;

// we need to replace the style block precisely
content = content.replace(/style=\{\{[\s\S]*?\} as any\}/m, newStyleStr);

fs.writeFileSync(editorPath, content);
console.log('Fixed fonts');
