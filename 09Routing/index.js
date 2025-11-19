
import http from 'http';

// /homepage
// /about
// /contact:id
// /products?query=searchTerm


// Basic and Simple Routing Example;;;
const server = http.createServer((req, res) => {

    // console.log(req.url);
   if (req.url === '/'){
    // res.end("<h1>Home Page</h1>");
    res.writeHead(200, "Ok", { "Content-Type": "text/html"});
    res.end(`
        <h1>
        <h1>Home</h1>
        <a href = "/contact">Contact Page</a>
        </h1>
        `)
    // res.end("<a href="/contact">Contact Page</a>");
    } else if (req.url === '/about') {
            res.writeHead(200, "Ok", { "Content-Type": "text/html"});

        res.end("<h1>About Section</h1>")
    } else if (req.url === '/contact') {
            res.writeHead(200, "Ok", { "Content-Type": "text/html"});

        res.end('<h1>Contact Page</h1>')
    } else {
            res.writeHead(404, "Bad", { "Content-Type": "text/html"});

        res.end("<h1>404 page not found :( </h1>")
    }
});


server.listen(8000, ()=> console.log('Server Up!'));