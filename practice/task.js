const http = require('http');
const url = require('url');
const fs = require('fs');
// CREATE HTTP SERVER

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;

  // HOME ROUTE
  if (req.method === 'GET' && path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to the Node.js HTTP Server');
  }

  // ABOUT ROUTE
  else if (req.method === 'GET' && path === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About Page</h1><p>This is a simple HTML response.</p>');
  }

  // USER ROUTE
  else if (req.method === 'GET' && path === '/user') {
    const { name, age } = parsedUrl.query;

    const userData = {
      name: name || 'Unknown',
      age: age || 'Not provided'
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(userData));
  }

  // 404 ROUTE
  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Page Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
fs.mkdirSync('./Newfolder/subfolder1 ./Newfolder/subfolder2', { recursive: true });

fs.rmdirSync('./Newfolder', { recursive: true });

fs.readdir('./', (err, files) => {
  if (err) {
    console.error('Error reading directory:', err);
    return;
  } 
  console.log('Files in current directory:', files);
});



