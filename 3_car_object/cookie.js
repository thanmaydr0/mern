const express = require("express");
const cp = require("cookie-parser");

const app = express();
app.use(cp());

//add 

app.get("/setcookie", (req, res) => {
    res.cookie("my_cookie", "Welcome to MERN");
    res.send("Cookies added");
});

//check
app.get("/getcookie", (req, res) => {
    res.send(req.cookies);
});

app.listen(3000);
console.log("Server running on port 3000");