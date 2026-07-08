const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// Replace the AnimatePresence children div class
content = content.replace(
  'className="w-full h-full"',
  'className={`w-full h-full resume-size-${data.fontSize || \'base\'} resume-spacing-${data.layoutSpacing || \'comfortable\'}`}'
);

fs.writeFileSync(editorPath, content);
console.log('Fixed classes');
