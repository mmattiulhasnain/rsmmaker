const fs = require('fs');
const path = require('path');

const templatesPath = path.join(__dirname, 'src', 'components', 'templates.tsx');
let content = fs.readFileSync(templatesPath, 'utf8');

// ringColor is invalid CSS property for React style.
content = content.replace(
  "style={{ ringColor: 'var(--theme-accent, #ccc)' }}",
  "style={{ '--tw-ring-color': 'var(--theme-accent, #ccc)' } as React.CSSProperties}"
);

fs.writeFileSync(templatesPath, content);
console.log('Fixed ringColor');
