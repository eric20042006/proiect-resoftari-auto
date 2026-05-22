const API = "http://localhost:3000/appointments";

// 🔹 LOAD (READ)
async function loadAppointments() {
  const res = await fetch(API);
  const data = await res.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");

    div.innerHTML = `
      <p>
        <b>${item.numeClient}</b> |
        ${item.marca} ${item.model} |
        ${item.pret}€ |
        <b>${item.status}</b>
      </p>

      <button onclick="deleteAppointment(${item.id})">Șterge</button>
      <button onclick="editAppointment(${item.id})">Editează</button>
    `;

    lista.appendChild(div);
  });
}

// 🔹 CREATE
document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const newItem = {
    numeClient: document.getElementById("numeClient").value,
    telefon: document.getElementById("telefon").value,
    marca: document.getElementById("marca").value,
    model: document.getElementById("model").value,
    pret: document.getElementById("pret").value,
    email: "",
    an: 0,
    motor: "",
    tipResoftare: "",
    dataProgramare: "",
    status: "programat"
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newItem)
  });

  loadAppointments();
  e.target.reset();
});

// 🔹 DELETE
async function deleteAppointment(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadAppointments();
}

// 🔹 UPDATE (simplu prompt, ca să fie ușor)
async function editAppointment(id) {
  const newStatus = prompt("Introdu status (programat / finalizat):");
  const newPret = prompt("Introdu noul preț:");

  const updated = {
    status: newStatus,
    pret: newPret
  };

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  });

  loadAppointments();
}

// start
loadAppointments();