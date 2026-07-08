const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// Add to dropdown options
content = content.replace(
  '<option value="harvard" className="bg-app-bg text-app-text">Harvard Template</option>',
  '<option value="corporate" className="bg-app-bg text-app-text">Corporate Layout</option>\n                <option value="harvard" className="bg-app-bg text-app-text">Harvard Template</option>'
);

// Add to text
content = content.replace(
  "{theme === 'harvard' && 'Harvard Template'}",
  "{theme === 'corporate' && 'Corporate Layout'}\n                {theme === 'harvard' && 'Harvard Template'}"
);

// Add to render
content = content.replace(
  "{theme === 'harvard' && <HarvardLayout data={data} />}",
  "{theme === 'corporate' && <CorporateLayout data={data} />}\n                {theme === 'harvard' && <HarvardLayout data={data} />}"
);

fs.writeFileSync(editorPath, content);
console.log('Updated editor with corporate layout');
