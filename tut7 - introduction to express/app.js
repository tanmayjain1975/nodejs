//core module
const http = require('http');

//external module
const express = require('express');

//local module
const requestHandler = require('./user');

const app = express();

app.get('/',(req, res, next) => {
    console.log("Came in first middleware", req.url, req.method);
    res.send("<p>Came from first middleware</p>");
    next();
})

app.post('/submit-details',(req, res, next) => {
    console.log("Came in second middleware", req.url, req.method);
    res.send("<p>Welcome to complete coding nodejs series</p>");
})

app.use('/',(req, res, next) => {
    console.log("Came in another middleware", req.url, req.method);
    res.send("<p>Came from another middleware</p>");
})


const Server = http.createServer(app);

const PORT = 3002;

Server.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});

