import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `Off the heat, whisk one raw egg yolk and a spoon of peanut butter into the hot broth: it turns glossy, thick and restaurant-rich in ten seconds.`;

if (entry.length > 180) throw new Error(`entry is ${entry.length} characters, limit 180`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
