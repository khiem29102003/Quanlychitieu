const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const mapping = [
  { text: 'Wealth', path: '/asset_vault' },
  { text: 'Forecast', path: '/wealth_velocity_forecast' },
  { text: 'Analytic', path: '/oracle_finance_dashboard' },
  { text: 'Settings', path: '/neural_optimization_settings' },
  { text: 'Oracle Insights', path: '/oracle_finance_dashboard' },
  { text: 'Wealth Projection', path: '/neural_wealth_projection' },
  { text: 'Neural Settings', path: '/neural_optimization_settings' },
  { text: 'Portfolio', path: '/neural_portfolio_audit' },
  { text: 'Nodes', path: '/system_status_node_map' },
  { text: 'Alerts', path: '/market_alerts' },
  { text: 'Vault', path: '/asset_vault' },
  { text: 'Deep Dive', path: '/portfolio_deep_dive' },
  { text: 'Records', path: '/transaction_matrix' }
];

const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  let originalContent = content;

  if (!content.includes("import { Link }")) {
    content = content.replace("import React from 'react';", "import React from 'react';\nimport { Link } from 'react-router-dom';");
  }

  // Header Title Link to Dashboard
  content = content.replace(/(<h[12][^>]*>Oracle Finance<\/h[12]>)/g, '<Link to="/" className="hover:opacity-80 transition-opacity">$1</Link>');

  mapping.forEach(link => {
    // For Buttons - strictly match within a single button tag
    const btnRegex = new RegExp(`(<button(?:(?!<\\/?button>)[\\s\\S])*?>${link.text}<(?:(?!<\\/?button>)[\\s\\S])*?<\\/button>)`, 'g');
    content = content.replace(btnRegex, (match) => {
      return match.replace(/^<button/i, `<Link to="${link.path}"`).replace(/<\/button>$/i, '</Link>');
    });

    // For Cursor-Pointer Divs
    const divRegex = new RegExp(`(<div[^>]*cursor-pointer[^>]*>(?:(?!<\\/?div>)[\\s\\S])*?>${link.text}<(?:(?!<\\/?div>)[\\s\\S])*?<\\/div>)`, 'g');
    content = content.replace(divRegex, (match) => {
      return match.replace(/^<div/i, `<Link to="${link.path}"`).replace(/<\/div>$/i, '</Link>');
    });
  });

  if (content !== originalContent) {
    fs.writeFileSync(path.join(pagesDir, file), content);
    console.log(`Updated links in ${file}`);
  }
});
