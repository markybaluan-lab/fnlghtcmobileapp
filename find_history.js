const fs = require('fs');
const path = require('path');

const historyPath = 'C:\\Users\\Admin\\AppData\\Roaming\\Code\\User\\History';
if (!fs.existsSync(historyPath)) {
    console.log('No VS Code history found.');
    process.exit(0);
}

const entries = fs.readdirSync(historyPath);
let targetFiles = {};

entries.forEach(dir => {
    let dirPath = path.join(historyPath, dir);
    if (!fs.statSync(dirPath).isDirectory()) return;

    let jsonPath = path.join(dirPath, 'entries.json');
    if (fs.existsSync(jsonPath)) {
        try {
            let data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
            if (data.resource && data.resource.includes('HOSPITAL-APP')) {
                // Find entry around March 17, 2026
                // e.g., 2026-03-17
                let bestEntry = null;
                data.entries.forEach(entry => {
                    let date = new Date(entry.timestamp);
                    if (date.getFullYear() === 2026 && date.getMonth() === 2 && date.getDate() === 17) {
                        bestEntry = entry;
                    }
                });

                if (bestEntry) {
                    let sourceFile = data.resource.replace('file:///', '').replace(/%3A/g, ':').replace(/\//g, '\\');
                    let historyFile = path.join(dirPath, bestEntry.id);
                    targetFiles[sourceFile] = historyFile;
                }
            }
        } catch (e) {
            // ignore malformed json
        }
    }
});

fs.writeFileSync('D:\\Projects\\HOSPITAL-APP\\march17_target.json', JSON.stringify(targetFiles, null, 2));
console.log('Found ' + Object.keys(targetFiles).length + ' files with March 17 history.');
