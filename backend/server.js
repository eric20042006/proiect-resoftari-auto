const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const FILE = "./backend/data/appointments.json";

// 🔹 citește datele
function getAll() {
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data);
}

// 🔹 salvează datele
function saveAll(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// 🔵 READ ALL
app.get("/appointments", (req, res) => {
  res.json(getAll());
});

// 🟢 CREATE
app.post("/appointments", (req, res) => {
  const data = getAll();

  const newItem = {
    id: Date.now(),
    ...req.body
  };

  data.push(newItem);
  saveAll(data);

  res.json(newItem);
});

// 🟡 UPDATE
app.put("/appointments/:id", (req, res) => {
  const data = getAll();
  const id = parseInt(req.params.id);

  const index = data.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Nu există programarea" });
  }

  data[index] = { ...data[index], ...req.body };

  saveAll(data);

  res.json(data[index]);
});

// 🔴 DELETE
app.delete("/appointments/:id", (req, res) => {
  let data = getAll();
  const id = parseInt(req.params.id);

  const newData = data.filter(item => item.id !== id);

  saveAll(newData);

  res.json({ message: "Programare ștearsă" });
});

// 🔥 START SERVER
app.listen(PORT, () => {
  console.log(`Server rulează pe http://localhost:${PORT}`);
});