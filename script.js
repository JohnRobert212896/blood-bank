let donors = JSON.parse(localStorage.getItem("donors")) || [];
let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

const donorTableBody = document.getElementById("donorTableBody");
const inventoryTableBody = document.getElementById("inventoryTableBody");

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const donor = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    bloodType: document.getElementById("bloodType").value,
    contact: document.getElementById("contact").value,
    address: document.getElementById("address").value
  };

  donors.push(donor);
  localStorage.setItem("donors", JSON.stringify(donors));
  renderDonors();
  updateDashboard();
  this.reset();
});

document.getElementById("inventoryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const bloodType = document.getElementById("inventoryBloodType").value;
  const units = parseInt(document.getElementById("units").value);

  const existing = inventory.find(item => item.bloodType === bloodType);

  if (existing) {
    existing.units += units;
  } else {
    inventory.push({ bloodType, units });
  }

  localStorage.setItem("inventory", JSON.stringify(inventory));
  renderInventory();
  updateDashboard();
  this.reset();
});

function renderDonors() {
  donorTableBody.innerHTML = "";

  donors.forEach((donor, index) => {
    donorTableBody.innerHTML += `
      <tr>
        <td>${donor.name}</td>
        <td>${donor.age}</td>
        <td><span class="badge bg-danger">${donor.bloodType}</span></td>
        <td>${donor.contact}</td>
        <td>${donor.address}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteDonor(${index})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

function renderInventory() {
  inventoryTableBody.innerHTML = "";

  inventory.forEach((item, index) => {
    let status = item.units > 5
      ? `<span class="badge bg-success">Available</span>`
      : `<span class="badge bg-warning text-dark">Low Stock</span>`;

    inventoryTableBody.innerHTML += `
      <tr>
        <td><span class="badge bg-danger">${item.bloodType}</span></td>
        <td>${item.units}</td>
        <td>${status}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteInventory(${index})">
            <i class="bi bi-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

function deleteDonor(index) {
  donors.splice(index, 1);
  localStorage.setItem("donors", JSON.stringify(donors));
  renderDonors();
  updateDashboard();
}

function deleteInventory(index) {
  inventory.splice(index, 1);
  localStorage.setItem("inventory", JSON.stringify(inventory));
  renderInventory();
  updateDashboard();
}

function searchBlood() {
  const bloodType = document.getElementById("searchBloodType").value;
  const searchResult = document.getElementById("searchResult");

  if (!bloodType) {
    searchResult.innerHTML = `
      <div class="alert alert-warning">
        Please select a blood type first.
      </div>
    `;
    return;
  }

  const result = inventory.find(item => item.bloodType === bloodType);

  if (result) {
    searchResult.innerHTML = `
      <div class="alert alert-success">
        <strong>${bloodType}</strong> is available with <strong>${result.units}</strong> unit(s).
      </div>
    `;
  } else {
    searchResult.innerHTML = `
      <div class="alert alert-danger">
        Sorry, <strong>${bloodType}</strong> is currently unavailable.
      </div>
    `;
  }
}

function updateDashboard() {
  document.getElementById("totalDonors").textContent = donors.length;

  const totalUnits = inventory.reduce((sum, item) => sum + item.units, 0);
  document.getElementById("totalUnits").textContent = totalUnits;

  document.getElementById("availableTypes").textContent = inventory.length;
}

renderDonors();
renderInventory();
updateDashboard();