const express = require("express");
const cors = require("cors");
const {MongoClient} = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function start() {
    await client.connect();

    const db = client.db("fruitdb");
    const fruits = db.collection("fruits");

    app.post("/add", async(req,res) => {
        await fruits.insertOne(req.body);
        res.send("Added");
    });

    app.get("/all", async(req, res) => {
        const data = await fruits.find().toArray();
        res.json(data);
    });

    app.listen(5000);
}

start();
console.log("Server started");