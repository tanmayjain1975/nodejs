const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "6399557739",
    database: "airbnb",
});

module.exports = pool.promise();