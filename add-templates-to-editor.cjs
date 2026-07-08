const fs = require('fs');
const path = require('path');

const editorPath = path.join(__dirname, 'src', 'components', 'ResumeEditor.tsx');
let content = fs.readFileSync(editorPath, 'utf8');

// 1. Import
content = content.replace(
  "CorporateLayout } from './templates';",
  "CorporateLayout, ExecutiveProLayout, ModernCleanLayout } from './templates';"
);

// 2. Type
content = content.replace(
  "useState<'minimal' | 'classic' | 'modern' | 'elegant' | 'tech' | 'creative' | 'executive' | 'professional' | 'desert' | 'galaxy' | 'white' | 'ats' | 'harvard' | 'corporate'>('corporate');",
  "useState<'minimal' | 'classic' | 'modern' | 'elegant' | 'tech' | 'creative' | 'executive' | 'professional' | 'desert' | 'galaxy' | 'white' | 'ats' | 'harvard' | 'corporate' | 'executive-pro' | 'modern-clean'>('modern-clean');"
);

// 3. Template List
const templateListAdditions = `                      { id: 'executive-pro', name: 'Executive Pro', desc: 'Sleek executive look' },
                      { id: 'modern-clean', name: 'Modern Clean', desc: 'Two column clean design' },
                      { id: 'harvard',`;
content = content.replace(
  "{ id: 'harvard',",
  templateListAdditions
);

// 4. Rendering
const renderingAdditions = `                {theme === 'executive-pro' && <ExecutiveProLayout data={data} />}
                {theme === 'modern-clean' && <ModernCleanLayout data={data} />}
                {theme === 'harvard' && <HarvardLayout data={data} />}`;
content = content.replace(
  "{theme === 'harvard' && <HarvardLayout data={data} />}",
  renderingAdditions
);

fs.writeFileSync(editorPath, content);
console.log('Added templates to editor');
