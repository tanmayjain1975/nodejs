const sumRequestHandler = (req, res) => {
    console.log("1. In sum request Handler", req.url);
    const body = [];
    let result;
    req.on('data', chunk => {
        body.push(chunk);
        console.log("2. Chunk Came");
    });
    req.on('end', () => {
        console.log("3. End event came");
        const bodyStr = Buffer.concat(body).toString();
        const params = new URLSearchParams(bodyStr);
        const bodyObj = Object.fromEntries(params);
        const result = Number(bodyObj.num1) + Number(bodyObj.num2);
        console.log(result);
    });
    
    console.log("4. Sending the response");
    res.setHeader('Content-Type', 'text/html');
res.write(`
    <html>
        <head><title>Calculator Result</title></head>
        <body>
            <h1>Calculator Result Page</h1>
            <p>The result is: ${result}</p>
        </body>
    </html>
    `);
return res.end();
}

exports.sumRequestHandler = sumRequestHandler;