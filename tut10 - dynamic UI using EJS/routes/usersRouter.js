//Core modules
const path = require('path');

//External modules
const express = require('express');
const userRouter = express.Router();

//Local Modules
const rootDir = require('../utils/pathUtil');
const {registeredHomes} = require('./hostRouter');

userRouter.get("/",(req, res, next) => {
    console.log(registeredHomes);
    res.render('home', {registeredHomes: registeredHomes});
})

module.exports = userRouter;