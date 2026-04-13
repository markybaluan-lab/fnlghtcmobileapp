const fs = require('fs');
const glob = require('glob'); // using simple fs

function getFiles(dir, files = []) {
  fs.readdirSync(dir).forEach(f => {
    let p = dir + '/' + f;
    if(fs.statSync(p).isDirectory()) getFiles(p, files);
    else if(p.endsWith('.tsx')) files.push(p);
  });
  return files;
}

const files = getFiles('app');

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let changed = false;

  // Restore import
  if (content.includes('// import removed')) {
    content = content.replace(/\/\/ import removed/g, 'import { LinearGradient } from "expo-linear-gradient";');
    changed = true;
  }

  // Restore self-closing tags
  let selfClosingRegex = /<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*\/>/g;
  if(selfClosingRegex.test(content)) {
    content = content.replace(selfClosingRegex, '<LinearGradient colors={["#0D9488", "#0F172A"]} style={$1} />');
    changed = true;
  }

  // Restore open tags and matching closing tags
  // We locate `<View style={[..., {backgroundColor: "#0F172A"}]}>`
  let openRegex = /<View\s+style=\{\[([^\[]+),\s*\{backgroundColor:\s*["']#0F172A["']\}\]\}\s*>/g;
  let match;
  while ((match = openRegex.exec(content)) !== null) {
      // Find the position of the closing '>'
      let startIdx = match.index + match[0].length;
      
      // We need to count <View and </View> to find the matching closing tag.
      // But actually, just doing a naive token stream is easy enough for React Native.
      let depth = 1;
      let currentIndex = startIdx;
      
      while(depth > 0 && currentIndex < content.length) {
          let nextOpen = content.indexOf('<View', currentIndex);
          let nextClose = content.indexOf('</View>', currentIndex);
          
          if (nextClose === -1) break; // formatting error
          
          if (nextOpen !== -1 && nextOpen < nextClose) {
              depth++;
              currentIndex = nextOpen + 5;
          } else {
              depth--;
              currentIndex = nextClose + 7;
              if (depth === 0) {
                  // Found the matching close tag!
                  let closeStart = nextClose;
                  content = content.substring(0, closeStart) + '</LinearGradient>' + content.substring(closeStart + 7);
                  
                  // Keep the match valid by adjusting indices or restarting loop
                  // Let's replace the open tag
                  let openStr = '<LinearGradient colors={["#0D9488", "#0F172A"]} style={' + match[1] + '}>';
                  content = content.substring(0, match.index) + openStr + content.substring(startIdx);
                  
                  // Restart the regex search from the beginning to avoid index skewing
                  openRegex.lastIndex = 0; 
                  changed = true;
                  break; 
              }
          }
      }
  }

  if (changed) {
    fs.writeFileSync(f, content);
    console.log('Restored with AST bracket logic:', f);
  }
});
