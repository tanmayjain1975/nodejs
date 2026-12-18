const path = require('path');

const express = require('express');
const rootDir = require('../utils/pathUtil');

const contactRoute = express.Router();

contactRoute.get("/contact-us", (req, res, next) => {
    console.log("Handling /contact-us for GET", req.url, req.method);
    res.sendFile(path.join(rootDir, "./views/contact-us.html"))
})


contactRoute.post("/contact-us", (req, res, next) => {
    console.log("Handling /contact-us for POST", req.url, req.method);
    res.sendFile(path.join(rootDir, "./views/contact-success.html"))
})

module.exports = contactRoute;