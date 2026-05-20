const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
  user: "postgres",
  host: "db",
  database: "mydb",
  password: "postgres",
  port: 5432,
});

client.connect()
  .then(() => console.log("PostgreSQL Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("AWS Docker Project Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});