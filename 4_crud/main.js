const fs = require("fs");

const filepath = "file.txt";
const content = "Hello World";
const updated = "Goodbye World";

//create
fs.writeFileSync(filepath, content);
console.log("File created successfully");


//read
let data = fs.readFileSync(filepath, "utf8");
console.log("File contents: ", data);


//update
fs.writeFileSync(filepath, updated);
console.log("File updated successfully");

//delete
fs.unlinkSync(filepath);
console.log("File deleted successfully");