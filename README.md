# CSV Dedupe Sprint

Header line is emitted once unchanged; data rows are compared as whole lines
and exact duplicates dropped, keeping the first occurrence in original order
(single pass with a hash set). One trailing empty line is ignored and every
output line ends with a newline.
Run: `node main.mjs < input.csv`
