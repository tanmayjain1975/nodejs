const http = require('http');

const server = http.createServer((req, res) =>{
    console.log(req.url, req.method, req.headers);

    if(req.url === '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>My First Page</title></head>');
        res.write('<body><h1>Welcome to my Home</h1></body>');
        res.write('</html>');
        res.end();
    }
    else if(req.url === '/products'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>My First Page</title></head>');
        res.write('<body><h1>Check out our Products</h1></body>');
        res.write('</html>');
        return res.end();
    }

        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>My First Page</title></head>');
        res.write('<body><h1>Hello from my Node.js server!</h1></body>');
        res.write('</html>');
        return res.end();
    
});

const PORT = 3001;
server.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`)
});