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

// Header-only input needs no dedupe set at all.
if (lines.length <= 1) {
  process.stdout.write(lines.length ? lines[0] + '\n' : '');
  process.exit(0);
}

const seen = new Set();
// Lazy copy: until the first duplicate appears every row is kept, so the
// original lines array is already the answer and no second array is built.
let kept = null;
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  // One hash lookup per row instead of has()+add(): the set only grows
  // when the row is new, which is exactly the keep condition.
  const sizeBefore = seen.size;
  seen.add(row);
  if (seen.size !== sizeBefore) {
    if (kept) kept.push(row);
  } else if (!kept) {
    // First duplicate at i: rows before it were all unique and kept.
    kept = lines.slice(0, i);
  }
}
process.stdout.write((kept ?? lines).join('\n') + '\n');
