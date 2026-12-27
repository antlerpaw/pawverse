import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../puppy/index.html',import.meta.url),'utf8');
test('fog modes stay playable',()=>{assert.match(html,/Math\.max\(18,CFG\.fog\[1\]\).*Math\.max\(75,CFG\.fog\[2\]\)/);assert.doesNotMatch(html,/Fog\(0x0b1026, 8, 34\)/)});
