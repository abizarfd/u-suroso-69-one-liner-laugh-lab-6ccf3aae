# The Dust Bunnies Saw It All

One-Liner Laugh Lab entry — a single funny line answering the prompt
"the excuse a robot vacuum gives after eating a sock".

`main.ts` (Node 22, stdlib only) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), validates it
(exactly one line, 1–200 characters, no control characters, no trailing
newline), then reads it back and verifies it byte-for-byte.

Run: `node main.ts`
