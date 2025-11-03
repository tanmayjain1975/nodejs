const http = require('http');

function requestListner(req, res){
    console.log(req);
}

const server = http.createServer(requestListner);

const PORT = 3001;
server.listen(PORT, ()=>{
    console.log(`Server running on address http://localhost:${PORT}`)
});