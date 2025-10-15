const http = require('http');
const server = http.createServer((req, res) => {
 if (req.url === '/' && req.method === 'GET') {
 res.writeHead(200, { 'Content-Type': 'text/plain' });
 res.write('Home Page');
 res.end();
 } else if (req.url === '/about' && req.method === 'GET') {
 res.writeHead(200, { 'Content-Type': 'text/plain' });
 res.write('About Page');
 res.end();
 } else {
 res.writeHead(404, { 'Content-Type': 'text/plain' });
 res.write('404 Not Found');
 res.end();
 }
});
server.listen(3000, () => {
 console.log('Server running at http://localhost:3000');
});

