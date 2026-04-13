const fs = require('fs');
const path = require('path');

const historyPath = 'C:\\Users\\Admin\\AppData\\Roaming\\Code\\User\\History';
if (!fs.existsSync(historyPath)) process.exit(0);

const entries = fs.readdirSync(historyPath);
let allDates = new Set();

entries.forEach(dir => {
    let dirPath = path.join(historyPath, dir);
    if (!fs.statSync(dirPath).isDirectory()) return;

    let jsonPath = path.join(dirPath, 'entries.json');
    if (fs.existsSync(jsonPath)) {
        try {
            let data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
            if (data.resource && data.resource.includes('HOSPITAL-APP')) {
                data.entries.forEach(entry => {
                    let d = new Date(entry.timestamp);
                    allDates.add(d.toISOString().split('T')[0]);
                });
            }
        } catch (e) { }
    }
});

console.log("Available history dates: " + Array.from(allDates).sort().join(", "));
