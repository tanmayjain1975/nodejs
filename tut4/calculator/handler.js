const {sumRequestHandler} = require('./sum');

const requestHandler = (req, res) => {
    console.log(req.url, req.method);
    if (req.url === '/') {
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <head><title>Calculator</title></head>
                <body>
                    <h1>Welcome to Calculator</h1>
                    <a href="/calculator">Go to Calculator</a>
                </body>
            </html>
            `);
        return res.end();
    }
    else if(req.url.toLowerCase() === '/calculator') {
        res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <head><title>Calculator</title></head>
                <body>
                    <h1>Calculator Page</h1>
                    <form action="/calculator-result" method="POST">
                        <input type="text" name="num1" placeholder="First Number" required>
                        <input type="text" name="num2" placeholder="Second Number" required>
                        <input type="submit" value="Sum">
                    </form>
                </body>
            </html>
            `);
            return res.end();
    }
    else if(req.url.toLowerCase() === '/calculator-result'  && req.method === 'POST') {
        return sumRequestHandler(req, res);
    }
    
    res.setHeader('Content-Type', 'text/html');
        res.write(`
            <html>
                <head><title>Calculator</title></head>
                <body>
                    <h1>404 Calculator not found</h1>
                </body>
            </html>
            `);
        return res.end();
}

exports.requestHandler = requestHandler;