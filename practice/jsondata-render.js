const http = require('http');
 
const server = http.createServer((req, res) => {
    if (req.url === '/data') {
        const jsonData = {  
            name: "John Doe",
            age: 30,
            city: "New York"
        };

        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(jsonData));
    } else {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('Not Found');
    }
});

server.listen(4000, () => {
    console.log('Server running at http://localhost:4000/');
});

