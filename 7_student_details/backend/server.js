const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function start() {
  await client.connect();

  const db = client.db("college");
  const students = db.collection("students");

  app.post("/add", async (req, res) => {
    await students.insertOne(req.body);
    res.send("Student Added");
  });

  app.get("/search/:name", async (req, res) => {
    const data = await students.find({
      name: { $regex: req.params.name, $options: "i" }
    }).toArray();

    res.json(data);
  });

  app.listen(5000);
}

start();
console.log("Server started");