const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// Fix duplicated `>`
content = content.replace("                >\n                >\n                  Appearance", "                >\n                  Appearance");

// Move template selector from Appearance to Templates
// But wait, the Template selector is under `Typography`? No, let's grep for it
