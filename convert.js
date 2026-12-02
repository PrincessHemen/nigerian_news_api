import fs from 'fs';

const svg = fs.readFileSync('nigeria.svg', 'utf8');

const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] ||
  `0 0 ${svg.match(/\swidth="([\d.]+)/)[1]} ${svg.match(/\sheight="([\d.]+)/)[1]}`;

const ds = [...svg.matchAll(/<path[^>]*?\sd="([^"]+)"/g)]
  .map(m => m[1].trim().replace(/^m/, 'M'))          // make the first move absolute
  .map(d => /z\s*$/i.test(d) ? d : d + ' z');        // make sure each shape is closed

const symbol = `<symbol id="ng" viewBox="${vb}">
  <path vector-effect="non-scaling-stroke" d="${ds.join(' ')}"/>
</symbol>`;

fs.writeFileSync('ng-symbol.html', symbol);
fs.writeFileSync('ng-symbol.ts', `export const NG_SYMBOL: string = ${JSON.stringify(symbol)};\n`);

console.log('viewBox:', vb, '| paths:', ds.length);