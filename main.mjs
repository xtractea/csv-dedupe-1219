import { readFileSync } from 'node:fs';

const text = readFileSync(0, 'utf8');
if (text.length === 0) process.exit(0);

// Fast path: plain LF input (the common case) splits directly, with no
// per-line mapping pass. Only CRLF input pays for stripping '\r'.
const lines = text.includes('\r')
  ? text.split('\n').map((l) => (l.endsWith('\r') ? l.slice(0, -1) : l))
  : text.split('\n');
// A single trailing empty line (the final newline) is ignored.
if (lines[lines.length - 1] === '') lines.pop();

const seen = new Set();
const kept = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  // One hash lookup per row instead of has()+add(): the set only grows
  // when the row is new, which is exactly the keep condition.
  const sizeBefore = seen.size;
  seen.add(row);
  if (seen.size !== sizeBefore) kept.push(row);
}
process.stdout.write(kept.join('\n') + '\n');
