const fs = require('fs'), path = require('path');
const src = path.join(__dirname, 'node_modules', '@ruffle-rs', 'ruffle');
const dst = path.join(__dirname, 'www', 'ruffle');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('Ruffle copié dans www/ruffle');
