const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src', 'index.css');
let content = fs.readFileSync(cssPath, 'utf8');

content = content.replace(/--text-xs:[^\n]+\n/g, '');
content = content.replace(/--text-sm:[^\n]+\n/g, '');
content = content.replace(/--text-base:[^\n]+\n/g, '');
content = content.replace(/--text-lg:[^\n]+\n/g, '');
content = content.replace(/--text-xl:[^\n]+\n/g, '');
content = content.replace(/--text-2xl:[^\n]+\n/g, '');
content = content.replace(/--text-3xl:[^\n]+\n/g, '');
content = content.replace(/--text-4xl:[^\n]+\n/g, '');

fs.writeFileSync(cssPath, content);
console.log('Fixed index.css');
