
import http from 'http';

// Create an HTTP server
// Create our server

const server = http.createServer((req, res) => {
    // console.log(req);
    // res.setHeader("Content-Type", "text/html");
    // res.statusCode = 404;
    // res.statusMessage = "Bad";

    // Shorthand for status (Code, Message, Headers);;;
    res.writeHead(200, "Good", { "Content-Type": "text/html"});


    res.write("<h1>Hello from Node js Server</h1>");
});


// Listening on port 3000

server.listen(8000, ()=> console.log('Server up!'));