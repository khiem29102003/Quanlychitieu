const fs = require('fs');
const path = require('path');

const prototypesDir = path.join(__dirname, '_prototypes');
const pagesDir = path.join(__dirname, 'src', 'pages');

if (!fs.existsSync(pagesDir)) {
  fs.mkdirSync(pagesDir, { recursive: true });
}

function toCamelCase(str) {
  return str.split('_').map(word => {
    if (!word) return '';
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join('');
}

function convertHtmlToJsx(html) {
  let content = html;
  
  // Clean up conversational text and unneeded head tags if any
  content = content.replace(/^[\s\S]*?(<body|<div\s+class="|<main|<header|<nav)/i, '$1');
  
  // Extract body content if present
  let bodyMatch = content.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (bodyMatch) {
    content = bodyMatch[1];
  }

  // Remove script, style, meta, link tags that might have sneaked in
  content = content.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  content = content.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  content = content.replace(/<meta[^>]*>/gi, '');
  content = content.replace(/<link[^>]*>/gi, '');
  
  // class to className
  content = content.replace(/class=/g, 'className=');
  // for to htmlFor
  content = content.replace(/for=/g, 'htmlFor=');
  
  // self close tags
  ['img', 'input', 'br', 'hr'].forEach(tag => {
    // Remove any end tags
    content = content.replace(new RegExp(`</${tag}>`, 'gi'), '');
    
    // Make opening tags self-closing
    content = content.replace(new RegExp(`<${tag}([^>]*?)>`, 'gi'), (match, p1) => {
      if (p1.trim().endsWith('/')) {
        return `<${tag}${p1}>`;
      }
      return `<${tag}${p1} />`;
    });
  });

  // Handle SVG attributes
  const attrs = {
    'viewbox=': 'viewBox=',
    'preserveaspectratio=': 'preserveAspectRatio=',
    'stroke-width=': 'strokeWidth=',
    'stroke-dasharray=': 'strokeDasharray=',
    'stroke-linecap=': 'strokeLinecap=',
    'stroke-linejoin=': 'strokeLinejoin=',
    'stop-color=': 'stopColor=',
    'stop-opacity=': 'stopOpacity=',
    'fill-rule=': 'fillRule=',
    'clip-rule=': 'clipRule=',
    'fill-opacity=': 'fillOpacity=',
    'lineargradient': 'linearGradient'
  };
  
  for (const [key, value] of Object.entries(attrs)) {
    content = content.replace(new RegExp(key, 'gi'), value);
  }

  // Handle inline styles
  content = content.replace(/style="([^"]+)"/gi, (match, p1) => {
    const styles = p1.split(';').filter(s => s.trim().length > 0).map(s => {
      let parts = s.split(':');
      if (parts.length < 2) return null;
      let key = parts.shift().trim();
      let val = parts.join(':').trim();
      key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
      val = val.replace(/'/g, '"');
      return `${key}: '${val}'`;
    }).filter(s => s !== null);
    return `style={{ ${styles.join(', ')} }}`;
  });

  // Replace HTML comments
  content = content.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
  return content;
}

const folders = fs.readdirSync(prototypesDir).filter(f => fs.statSync(path.join(prototypesDir, f)).isDirectory());

folders.forEach(folder => {
  const compName = toCamelCase(folder);
  const htmlFile = path.join(prototypesDir, folder, 'code.html');
  if (fs.existsSync(htmlFile)) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    const jsxContent = convertHtmlToJsx(html);
    
    const reactComponent = `import React from 'react';

export default function ${compName}() {
  return (
    <>
      ${jsxContent}
    </>
  );
}
`;
    fs.writeFileSync(path.join(pagesDir, `${compName}.jsx`), reactComponent);
    console.log(`Updated ${compName}.jsx`);
  }
});
