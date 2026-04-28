import { createServer } from 'node:http';
import { createBareServer } from '@tomphttp/bare-server-node';

const bare = createBareServer('/bare/');
const server = createServer();

server.on('request', (req, res) => {
  if (bare.shouldRoute(req)) {
    bare.routeRequest(req, res);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Radical Bare server running. Endpoint: /bare/');
  }
});

server.on('upgrade', (req, socket, head) => {
  if (bare.shouldRoute(req)) {
    bare.routeUpgrade(req, socket, head);
  } else {
    socket.end();
  }
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Bare server running on port ${PORT}`);
  console.log(`Endpoint: http://localhost:${PORT}/bare/`);
});
