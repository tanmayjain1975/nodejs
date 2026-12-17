const fs = require('fs');

const userRequestHandler = (req, res) => {
    console.log(req.url, req.method);

    if (req.url === '/' && req.method === 'GET') {
        res.setHeader('Content-Type', 'text/html');
        res.write('<html>');
        res.write('<head><title>My First Page</title></head>');
        res.write('<body><h1>Enter your Details</h1>');
        res.write('<form action="/submit-details" method="POST">');
        res.write('<input type="text" name="username" placeholder="Username"/><br>');
        res.write('<label for="male">Male</label>');
        res.write('<input type="radio" id="male" name="gender" value="male"/>');
        res.write('<label for="female">Female</label>');
        res.write('<input type="radio" id="female" name="gender" value="female"/><br>');
        res.write('<button type="submit">Submit</button>');
        res.write('</form>');
        res.write('</body>');
        res.write('</html>');
        return res.end();
    }

    else if (req.url.toLowerCase() === '/submit-details' && req.method === 'POST') {
        const body = [];
        req.on('data', chunk => {
            console.log(chunk);
            body.push(chunk);
        });

        req.on('end', () => {
            const fullbody = Buffer.concat(body).toString();
            console.log(fullbody);
            const params = new URLSearchParams(fullbody); ls
            
            const bodyObject = {};
            for(const [key, val] of params.entries()){
                bodyObject[key] = val;
            }
            console.log(bodyObject);
            fs.writeFile('user.txt', JSON.stringify(bodyObject), error => {
                console.log("Data written successfully");
                res.statusCode = 302;
                res.setHeader('location', '/');
                return res.end();
            });
        });
        res.statusCode = 302;
        res.setHeader('Location', '/');
    }
    else {
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Not Found</title></head>');
    res.write('<body><h1>404 - Page Not Found</h1></body>');
    res.write('</html>');
    res.end();
}
};

module.exports = userRequestHandler;    