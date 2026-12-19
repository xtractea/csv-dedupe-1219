# CSV Dedupe Sprint

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/xtractea/csv-dedupe-1219/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/xtractea/csv-dedupe-1219/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Header line is emitted once unchanged; data rows are compared as whole lines
and exact duplicates dropped, keeping the first occurrence in original order
(single pass, one hash-set lookup per row; plain LF input skips the CRLF
stripping pass). One trailing empty line is ignored and every
output line ends with a newline.
Run: `node main.mjs < input.csv`
