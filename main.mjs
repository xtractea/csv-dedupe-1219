import { readFileSync } from 'node:fs';

const text = readFileSync(0, 'utf8');
if (text.length === 0) process.exit(0);

const lines = text.split('\n').map((l) => (l.endsWith('\r') ? l.slice(0, -1) : l));
// A single trailing empty line (the final newline) is ignored.
if (lines[lines.length - 1] === '') lines.pop();

const seen = new Set();
const kept = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    kept.push(row);
  }
}
process.stdout.write(kept.join('\n') + '\n');
