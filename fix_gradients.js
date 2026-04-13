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
  if(content.includes('LinearGradient')) {
    content = content.replace(/import\s+\{\s*LinearGradient\s*\}\s+from\s+['"]expo-linear-gradient['"];?/g, '// import removed');
    // For self closing
    content = content.replace(/<LinearGradient\s+colors=\{[^}]+\}\s+style=\{([^}]+)\}\s*\/>/g, '<View style={[$1, {backgroundColor: "#0F172A"}]} />');
    content = content.replace(/<LinearGradient\s+colors=\{[^}]+\}\s+style=\{(StyleSheet[^}]+)\}\s*\/>/g, '<View style={[$1, {backgroundColor: "#0F172A"}]} />');
    
    // For elements with children
    content = content.replace(/<LinearGradient\s+colors=\{[^}]+\}\s+style=\{([^}]+)\}\s*>/g, '<View style={[$1, {backgroundColor: "#0F172A"}]}>');
    content = content.replace(/<\/LinearGradient>/g, '</View>');
    
    fs.writeFileSync(f, content);
    console.log('Fixed:', f);
  }
});
