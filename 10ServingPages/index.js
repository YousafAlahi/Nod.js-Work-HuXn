
import http from 'http';
import fs from 'fs';
import { error } from 'console';


const server = http.createServer((req, res) => {

if(req.url === '/'){
    res.writeHead(200, "Ok", { "Content-type": "text/html"});

    fs.readFile('./public/home.html', (error, data) => {
        if(error) throw error;
    res.end(data);
});

}else if(req.url === '/about'){
    res.writeHead(200, "Ok", { "Content-Type": "text/html"});
    fs.readFile('./public/about.html', (error, data)=> {
        if(error) throw error;
        res.end(data);
    });
    
}else {
    res.writeHead(404, "Not Found", { "Content-Type": "text/html"});
    res.end('<h1>404 Page Not Found </h1>');
}



});

server.listen(8000, () => console.log('Server Up!'));