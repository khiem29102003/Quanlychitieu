const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  const original = content;

  // Strip big blocks of bare text that appear before the first JSX element or comment
  // Pattern: text lines before the first < in the return body
  content = content.replace(/(return \(\n\s*<>\s*\n)([\s\S]*?)(<[a-zA-Z{])/m, (match, ret, mid, first) => {
    // Remove lines that are pure text (no JSX tags, no JS expressions)
    const cleaned = mid.split('\n').filter(line => {
      const trimmed = line.trim();
      // Keep empty lines and lines that look like JSX/JS
      if (!trimmed) return true;
      if (trimmed.startsWith('<') || trimmed.startsWith('{') || trimmed.startsWith('//') || trimmed.startsWith('/*')) return true;
      // Discard plain text lines
      return false;
    }).join('\n');
    return ret + cleaned + first;
  });

  if (content !== original) {
    fs.writeFileSync(path.join(pagesDir, file), content);
    console.log(`Cleaned ${file}`);
  }
});
