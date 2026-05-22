const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/appointments.json");

function getAll() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function saveAll(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { getAll, saveAll };