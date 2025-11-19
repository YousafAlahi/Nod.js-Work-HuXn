

import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(200, "Good", { "Content-Type": "text/html"});
    res.write("<h1>Yousaf Khan</h1>");
});
server.listen(8000, ()=> console.log('Server up!'));