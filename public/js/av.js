import { getState, setState } from "./state.js";

const state = getState();

if (!state.votingCredential || !state.votingCredential.startsWith("CRED-")) {
  window.location.href = "/ar.html";
}

document.getElementById("credential").value = state.votingCredential;

let selectedCandidate = null;
let selectedCandidateName = "";
let modal = null;

// Inicializar modal
document.addEventListener("DOMContentLoaded", () => {
  modal = new bootstrap.Modal(
    document.getElementById("confirmModal")
  );
});

// Carregar candidatos
async function loadCandidates() {
  const res = await fetch("/api/av/candidates");
  const data = await res.json();

  const grid = document.getElementById("candidatesGrid");
  grid.innerHTML = "";

  data.candidates.forEach(c => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="candidate-card"
           onclick="openConfirmModal(${c.id}, '${c.name.replace(/'/g, "\\'")}')">
        <div class="candidate-icon">👤</div>
        <div class="candidate-name">${c.name}</div>
        <div class="candidate-id">ID ${c.id}</div>
      </div>
    `;

    grid.appendChild(col);
  });
}

// Abrir modal de confirmação
function openConfirmModal(id, name) {
  selectedCandidate = id;
  selectedCandidateName = name;

  document
    .querySelectorAll(".candidate-card")
    .forEach(c => c.classList.remove("selected"));

  event.currentTarget?.classList?.add("selected");

  document.getElementById("selectedCandidateName").textContent = name;
  modal.show();
}

// Confirmar voto
async function confirmVote() {
  const box = document.getElementById("alertBox");

  modal.hide();

  box.className = "alert alert-info";
  box.innerHTML = `<div class="loader av"></div> A submeter voto...`;
  box.classList.remove("d-none");

  const res = await fetch("/api/av/vote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      voting_credential: state.votingCredential,
      candidate_id: selectedCandidate
    })
  });

  const data = await res.json();

  if (data.success) {
    setState({ hasVoted: true });

    box.className = "alert alert-success";
    box.innerHTML = `
      Voto registado com sucesso.<br/>
      <a href="/aa.html" class="btn btn-theme mt-2">
        Ir para Apuramento
      </a>`;
  } else {
    box.className = "alert alert-danger";
    box.textContent = data.message || "Erro ao submeter voto.";
  }
}

// Expor funções
window.openConfirmModal = openConfirmModal;
window.confirmVote = confirmVote;

loadCandidates();
