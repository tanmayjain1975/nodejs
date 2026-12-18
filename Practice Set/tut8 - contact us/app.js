const express = require("express");

const homeRoute = require("./routes/homeRoute");
const contactRoute = require("./routes/userRoute");
const rootDir = require('./utils/pathUtil');


const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(homeRoute);
app.use(contactRoute)


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})