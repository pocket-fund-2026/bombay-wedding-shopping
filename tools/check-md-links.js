// Self-check: every .md URL in llms.txt must have a generated twin in md/ (run after build-markdown.py).
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const urls = [...fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8').matchAll(/https:\/\/bombay-bride\.com(\/\S+)\.md\b/g)].map(m => m[1]);
const missing = urls.filter(u => !fs.existsSync(path.join(ROOT, 'md', u + '.md')));
console.log(`${urls.length} .md URLs in llms.txt, ${missing.length} missing`, missing);
process.exit(missing.length || !urls.length ? 1 : 0);
