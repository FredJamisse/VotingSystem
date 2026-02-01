import { setState } from "./state.js";

async function emitCredential() {
  const citizen = document.getElementById("citizen").value.trim();
  const msg = document.getElementById("messageBox");
  const btn = document.getElementById("btnNext");
  const credBox = document.getElementById("credentialBox");
  const credValue = document.getElementById("credentialValue");

  // Reset UI
  msg.classList.add("d-none");
  btn.classList.add("d-none");
  credBox.classList.add("d-none");

  if (!citizen) {
    msg.className = "alert alert-warning fade-in";
    msg.textContent = "Introduza o número do cartão de cidadão.";
    msg.classList.remove("d-none");
    return;
  }

  // Loader
  msg.className = "alert alert-info fade-in";
  msg.innerHTML = `<div class="loader"></div> A verificar elegibilidade...`;
  msg.classList.remove("d-none");

  const res = await fetch("/api/ar/credential", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ citizen_card_number: citizen })
  });

  const data = await res.json();

  if (data.votingCredential?.startsWith("CRED-")) {
    setState({ votingCredential: data.votingCredential });

    msg.className = "alert alert-success fade-in";
    msg.textContent = "Eleitor elegível. Credencial emitida com sucesso.";

    // Mostrar credencial
    credValue.textContent = data.votingCredential;
    credBox.classList.remove("d-none");

    btn.classList.remove("d-none");

  } else {
    msg.className = "alert alert-danger fade-in";
    msg.textContent =
      "O eleitor não é elegível para votar neste processo.";
  }
}

window.emitCredential = emitCredential;
window.goNext = () => (window.location.href = "/av.html");
