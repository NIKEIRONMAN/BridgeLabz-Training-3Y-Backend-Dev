const http = require('http');
const path = require('path');
const fs = require('fs');

const server = http.createServer((req,res) => {
    // const filePath = path.join(__dirname, 'index.html');
    // fs.readFile(filePath, (err, data) => {
    //     if (err) {
    //         res.writeHead(404);
    //         res.end('File not found');
    //     } else {
    //         res.writeHead(200, {'Content-Type': 'text/html'});
    //         res.end(data);
    //     }
    // });

    if (req.url === '/') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>Welcome to the Home Page</h1>');
    }
    else if (req.url === '/about') {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>About Us</h1><p>This is the about page.</p>');
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});





