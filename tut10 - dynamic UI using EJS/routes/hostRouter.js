//Core modules
const path = require('path');

//External modules
const express = require ('express');
const hostRouter = express.Router();
const rootDir = require('../utils/pathUtil');

hostRouter.get("/add-home",(req, res, next) => {
    res.sendFile(path.join(rootDir, "./views/addHome.html"));
})

const registeredHomes = [];

hostRouter.post("/add-home",(req, res, next) => {
    console.log("Home Registration successful for", req.body, req.body.HouseName);
    registeredHomes.push({HouseName: req.body.HouseName});
    res.sendFile(path.join(rootDir, "./views/homeAdded.html"));
})

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;