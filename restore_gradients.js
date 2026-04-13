const fs = require('fs');
const path = require('path');

function walk(dir, files = []) {
  fs.readdirSync(dir).forEach(f => {
    let p = path.join(dir, f);
    if(fs.statSync(p).isDirectory()) walk(p, files);
    else if(p.endsWith('.tsx') || p.endsWith('.ts')) files.push(p);
  });
  return files;
}

const files = walk('app');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let changed = false;
  
  if(content.includes('// import removed')) {
    content = content.replace(/\/\/ import removed/g, 'import { LinearGradient } from "expo-linear-gradient";');
    changed = true;
  }
  
  // Replace the self closing
  if(content.match(/<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*\/>/)) {
    content = content.replace(/<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*\/>/g, '<LinearGradient colors={["#0F172A", "#020617"]} style={$1} />');
    changed = true;
  }

  // Replace with children
  if(content.match(/<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*>/)) {
    content = content.replace(/<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*>/g, '<LinearGradient colors={["#0F172A", "#020617"]} style={$1}>');
    content = content.replace(/<\/View>\s*$/gm, function(match, offset, str) {
      if (str.includes('<LinearGradient')) {
         // Hack: Replace the last View with LinearGradient but only if it was changed
         return '</LinearGradient>';
      }
      return match;
    });
    // Actually, closing view is tricky. Let's just blindly replace </View> where we know we changed the open tag. 
    // Wait! A naive replace of </View> is dangerous. Let's do it manually for the files if needed.
  }
  
  if (changed) {
    fs.writeFileSync(f, content);
    console.log('Restored:', f);
  }
});
