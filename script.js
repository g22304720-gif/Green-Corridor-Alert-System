let alerts = 0;
let progress = 0;

let map = null;
let ambulancePosition = [29.4709, 77.7033];
let ambulanceMarker = null;
let ambulanceTimer = null;

// Initialize the map and display ambulance location

function initializeMap() {
  map = L.map("map").setView(ambulancePosition, 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
  }).addTo(map);

  ambulanceMarker = L.marker(ambulancePosition)
    .addTo(map)
    .bindPopup("🚑 Demo Ambulance");
}

// Start automatic ambulance movement

function startAmbulance() {
  if (ambulanceTimer !== null) {
    return;
  }

  ambulanceTimer = setInterval(function () {
    moveAmbulance();

    if (progress >= 100) {
      clearInterval(ambulanceTimer);
      ambulanceTimer = null;
    }
  }, 2000);
}

// Reset ambulance journey to the starting position

function resetJourney() {
  clearInterval(ambulanceTimer);
  ambulanceTimer = null;

  progress = 0;

  document.getElementById("progressBar").style.width = "0%";
  document.getElementById("progressText").innerText = "0% Completed";

  ambulancePosition = [29.4709, 77.7033];

  if (ambulanceMarker && map) {
    ambulanceMarker.setLatLng(ambulancePosition);
    map.panTo(ambulancePosition);
  }
}

// Show the selected dashboard section

function showSection(sectionName) {
  let pages = document.querySelectorAll(".page");

  pages.forEach(function (page) {
    page.classList.add("hidden");
  });

  document.getElementById(sectionName).classList.remove("hidden");
  if (sectionName === "dashboard") {
    setTimeout(function () {
      if (!map) {
        initializeMap();
      } else {
        map.invalidateSize();
      }
    }, 200);
  }
}

// Submit a new emergency requests

let form = document.getElementById("requestForm");
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  let start = document.getElementById("start").value;
  let destination = document.getElementById("destination").value;
  let priority = document.getElementById("priority").value;

  try {
    let response = await fetch("http://localhost:3000/api/requests/create", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        start: start,
        destination: destination,
        priority: priority,
      }),
    });

    let data = await response.json();

    if (response.ok) {
      alert("Request saved successfully!");
      loadRequests();
      document.getElementById("requestForm").reset();
      showSection("dashboard");
    } else {
      alert(data.message);
      return;
    }
  } catch (error) {
    alert("Server connection failed!");
    return;
  }
});

// Load all emergency requests

async function loadRequests() {
  let response = await fetch("http://localhost:3000/api/requests/all");

  let requests = await response.json();

  let table = document.getElementById("requestTable");

  table.innerHTML = "";

  requests.forEach(function (request) {
    let row = document.createElement("tr");

    row.innerHTML = `
            <td>${request.start_location}</td>
            <td>${request.destination}</td>
            <td>${request.priority}</td>
            <td>
              <select onchange="updateStatus(${request.id}, this.value)">
                <option value="Pending" ${request.status == "Pending" ? "selected" : ""}>Pending</option>
                <option value="Active" ${request.status == "Active" ? "selected" : ""}>Active</option>
                <option value="Completed" ${request.status == "Completed" ? "selected" : ""}>Completed</option>
              </select>
            </td>
        `;

    table.appendChild(row);
  });
  let total = requests.length;
  let active = 0;

  requests.forEach(function (request) {
    if (request.status != "Completed") {
      active++;
    }
  });

  document.getElementById("totalRequests").innerText = total;
  document.getElementById("activeRequests").innerText = active;
}

// Update the status

async function updateStatus(id, status) {
  try {
    let response = await fetch(
      `http://localhost:3000/api/requests/update-status/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: status,
        }),
      },
    );

    let data = await response.json();

    if (response.ok) {
      alert("Status updated successfully!");
      loadRequests();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert("Server connection failed!");
  }
}

// Display a  new traffic alert on the dashboard

function addAlert(message) {
  let alertList = document.getElementById("alertList");

  if (alerts === 0) {
    alertList.innerHTML = "";
  }

  let item = document.createElement("li");

  item.innerText = message;

  alertList.appendChild(item);

  alerts++;

  document.getElementById("totalAlerts").innerText = alerts;
}

// Save a new traffic alerts

async function addNewAlert() {
  let message = document.getElementById("alertMessage").value;

  if (message.trim === "") {
    alert("Please enter an alert message!");
    return;
  }

  try {
    let response = await fetch("http://localhost:3000/api/alerts/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
      }),
    });

    let data = await response.json();

    if (response.ok) {
      alert("Alert added successfully!");
      addAlert(message);
      document.getElementById("alertMessage").value = "";
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert("Server connection failed!");
  }
}

// Load saved traffic alerts

async function loadAlerts() {
  let response = await fetch("http://localhost:3000/api/alerts/all");

  let data = await response.json();

  let alertList = document.getElementById("alertList");

  alertList.innerHTML = "";

  alerts = data.length;

  data.forEach(function (alert) {
    let item = document.createElement("li");

    item.innerText = alert.message;

    alertList.appendChild(item);
  });

  document.getElementById("totalAlerts").innerText = alerts;

  if (alerts === 0) {
    alertList.innerHTML = "<li>No traffic alerts available.</li>";
  }
}

loadRequests();
loadAlerts();
initializeMap();