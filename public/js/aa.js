import { getState, clearState } from "./state.js";

const state = getState();
if (!state.hasVoted) window.location.href = "/av.html";

document.getElementById("resultsTable").innerHTML =
  `<tr><td colspan="3" class="text-center">
     <div class="loader aa"></div> A apurar resultados...
   </td></tr>`;

async function loadResults() {
  const res = await fetch("/api/aa/results");
  const data = await res.json();

  const results = [...data.results].sort((a, b) => b.votes - a.votes);

  document.getElementById("winnerName").textContent = results[0].name;
  document.getElementById("winnerBox").classList.remove("d-none");

  document.getElementById("resultsTable").innerHTML =
    results.map((r, i) => `
      <tr class="${i === 0 ? "table-success fw-bold" : ""}">
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.votes}</td>
      </tr>
    `).join("");

  new Chart(document.getElementById("resultsChart"), {
    type: "bar",
    data: {
      labels: results.map(r => r.name),
      datasets: [{
        data: results.map(r => r.votes),
        label: "Número de votos"
      }]
    },
    options: { plugins: { legend: { display: false } } }
  });
}

window.restart = () => {
  clearState();
  window.location.href = "/index.html";
};

loadResults();
