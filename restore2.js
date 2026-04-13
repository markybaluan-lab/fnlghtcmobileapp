const fs = require('fs');
const files = [
  'app/main/appointments.tsx',
  'app/main/billing.tsx',
  'app/main/labs.tsx',
  'app/main/patient_dashboard.tsx',
  'app/main/pharmacy.tsx',
  'app/main/profile.tsx',
  'app/main/records.tsx',
  'app/main/referrals.tsx',
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let lines = fs.readFileSync(f, 'utf8').split('\n');
    let changed = false;
    for(let i=0; i<lines.length; i++) {
        if (lines[i].includes('// import removed')) {
            lines[i] = 'import { LinearGradient } from "expo-linear-gradient";';
            changed = true;
        }
        if (lines[i].includes('{backgroundColor: "#0F172A"}]} />')) {
            lines[i] = lines[i].replace(/<View style=\{\[(.*?),\s*\{backgroundColor: "#0F172A"\}\]\}\s*\/>/, '<LinearGradient colors={["#0F172A", "#020617"]} style={$1} />');
            changed = true;
        }
        if (lines[i].includes('{backgroundColor: "#0F172A"}]}>')) {
            lines[i] = lines[i].replace(/<View style=\{\[(.*?),\s*\{backgroundColor: "#0F172A"\}\]\}\s*>/, '<LinearGradient colors={["#0F172A", "#020617"]} style={$1}>');
            changed = true;
        }
        // Instead of replacing </View>, we look for where the matching View tag would close.
        // Since the files are small and the LinearGradient usually just wrapped the header:
        // Actually, in the old grep logs:
        // </LinearGradient> was on line 52 for appointments.tsx
        // If we know the exact file structure, LinearGradient only wrapped the header.
        // It's much easier to just find the </View> that corresponds to header. 
        // A simple heuristic: if we opened a LinearGradient, we replace the first matching </View> with </LinearGradient>.
    }
    fs.writeFileSync(f, lines.join('\n'));
  }
});
