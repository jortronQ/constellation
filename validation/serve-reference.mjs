// Serve the same static output as a build, at root and beneath a Pages-style prefix.
import { createServer } from 'node:http';
import { isIPv4 } from 'node:net';
import { buildReference } from '../reference/build.mjs';

const args = process.argv.slice(2);
const usage = 'Usage: node validation/serve-reference.mjs [PORT] [--lan MAC_LAN_IPV4]';
const port = args[0] && !args[0].startsWith('--') ? Number(args.shift()) : 4388;
const hosts = ['127.0.0.1'];
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(usage);
if (args.length) {
  const privateAddress = isIPv4(args[1]) && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(args[1]);
  if (args.length !== 2 || args[0] !== '--lan' || !privateAddress) {
    throw new Error(usage);
  }
  hosts.push(args[1]);
}
const prefix = '/constellation';
const types = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg',
  ico: 'image/x-icon'
};
const files = await buildReference();
function handleRequest(request, response) {
  const path = request.url.split('?')[0];
  if (path === prefix || path === prefix + '/docs' || path === '/docs') {
    return response.writeHead(302, { Location: path + '/' }).end();
  }
  const relative = path.startsWith(prefix + '/') ? path.slice(prefix.length + 1) : path.slice(1);
  const file = relative.endsWith('/') || !relative ? relative + 'index.html' : relative;
  const data = files.get(file);
  if (data === undefined) return response.writeHead(404).end();
  const type = types[file.split('.').at(-1)] ?? 'text/plain; charset=utf-8';
  response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(data);
}

const servers = [];
try {
  // Use separate listeners so enabling LAN access never binds every interface.
  for (const host of hosts) {
    const server = createServer(handleRequest);
    servers.push(server);
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(port, host, resolve);
    });
  }
  for (const host of hosts) console.log(`http://${host}:${port}${prefix}/`);
} catch (error) {
  for (const server of servers) if (server.listening) server.close();
  console.error(`Unable to start the reference preview: ${error.message}`);
  process.exitCode = 1;
}
