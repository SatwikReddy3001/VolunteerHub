// Sample events
const events = [
  { id: 1, name: "Park Clean-up", hours: 3 },
  { id: 2, name: "Blood Donation Camp", hours: 2 },
  { id: 3, name: "Tree Plantation", hours: 4 }
];

let joined = [];

// Render events
const eventList = document.getElementById("eventList");
events.forEach(ev => {
  const div = document.createElement("div");
  div.className = "event";
  div.innerHTML = `
    <strong>${ev.name}</strong> - ${ev.hours} hrs
    <br>
    <button id="join-${ev.id}">Join</button>
  `;
  eventList.appendChild(div);

  document.getElementById(`join-${ev.id}`).addEventListener("click", () => {
    if (!joined.includes(ev.id)) {
      joined.push(ev.id);
      updateDashboard();
      document.getElementById(`join-${ev.id}`).disabled = true;
    }
  });
});

// Update dashboard
function updateDashboard() {
  const totalHours = joined
    .map(id => events.find(e => e.id === id).hours)
    .reduce((a, b) => a + b, 0);

  document.getElementById("totalHours").textContent = totalHours;
  document.getElementById("eventsJoined").textContent = joined.length;
}
