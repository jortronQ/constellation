// Loopback unless explicitly bound to one private IPv4 interface.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { isIPv4 } from 'node:net';

const [port = '4387', flag, address, ...extra] = process.argv.slice(2);
const privateAddress = isIPv4(address) && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address);
if (extra.length || (flag !== undefined && (flag !== '--lan' || !privateAddress))) {
  throw new Error('Usage: node examples/css/serve.mjs PORT [--lan PRIVATE_IPV4]');
}
const host = address ?? '127.0.0.1';

const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/style.css', ['style.css', 'text/css']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/tokens', ['../../tokens/foundations.json', 'application/json']],
  ['/colours', ['../../validation/colours.json', 'application/json']],
  ['/stars.svg', ['../../assets/stars.svg', 'image/svg+xml']]
]);
const server = createServer(async (req, res) => {
  const entry = files.get(req.url);
  if (!entry) return res.writeHead(404).end();
  try {
    const data = await readFile(new URL(entry[0], import.meta.url));
    res.writeHead(200, {'Content-Type': entry[1] + '; charset=utf-8', 'Cache-Control': 'no-store'}).end(data);
  } catch { res.writeHead(500).end('Missing specimen input'); }
});
server.listen(Number(port), host, () => {
  console.log('http://' + host + ':' + server.address().port);
});
