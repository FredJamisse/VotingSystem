const express = require("express");
const cors = require("cors");
const path = require("path");

const grpcClient = require("./grpcClient");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir frontend
app.use(
  express.static(
    path.join(__dirname, "..", "public")
  )
);

// ---------- AR : Autoridade de Registo ----------

app.post("/api/ar/credential", async (req, res) => {
  try {
    const { citizen_card_number } = req.body;

    if (!citizen_card_number) {
      return res.status(400).json({
        error: "Número do cartão de cidadão é obrigatório"
      });
    }

    const result = await grpcClient.issueCredential(citizen_card_number);
    res.json(result);

  } catch (err) {
    console.error("AR error:", err);
    res.status(500).json({ error: "Erro na Autoridade de Registo" });
  }
});

// ---------- AV : Autoridade de Votação ----------

app.get("/api/av/candidates", async (req, res) => {
  try {
    const result = await grpcClient.getCandidates();
    res.json(result);

  } catch (err) {
    console.error("AV candidates error:", err);
    res.status(500).json({ error: "Erro ao obter candidatos" });
  }
});

app.post("/api/av/vote", async (req, res) => {
  try {
    let { voting_credential, candidate_id } = req.body;

    voting_credential = String(voting_credential || "").trim();
    candidate_id = Number(candidate_id);

    if (!voting_credential || !candidate_id) {
      return res.status(400).json({
        error: "Credencial e ID do candidato são obrigatórios"
      });
    }

    const result = await grpcClient.submitVote(
      voting_credential,
      candidate_id
    );

    res.json(result);

  } catch (err) {
    console.error("AV vote error:", err);
    res.status(500).json({ error: "Erro na Autoridade de Votação" });
  }
});

// ---------- AA : Autoridade de Apuramento ----------

app.get("/api/aa/results", async (req, res) => {
  try {
    const result = await grpcClient.getResults();
    res.json(result);

  } catch (err) {
    console.error("AA results error:", err);
    res.status(500).json({ error: "Erro na Autoridade de Apuramento" });
  }
});

// ---------- Start server ----------

app.listen(PORT, () => {
  console.log(`🗳️ Voting System backend running at http://localhost:${PORT}`);
});
