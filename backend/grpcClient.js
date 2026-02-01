const { exec } = require("child_process");
const path = require("path");

const PROTO_DIR = path.join(__dirname, "..", "protos");
const HOST = "ken01.utad.pt:9091";
const GRPCURL = "grpcurl";

function run(cmd) {
  return new Promise((resolve, reject) => {
    exec(cmd, (err, stdout, stderr) => {
      if (err) {
        console.error("grpcurl error:", stderr);
        return reject(stderr || err.message);
      }
      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject("Resposta inválida do serviço gRPC");
      }
    });
  });
}

// ---------- AR ----------
exports.issueCredential = (citizen_card_number) =>
  run(
    `${GRPCURL} -insecure ` +
    `-import-path "${PROTO_DIR}" ` +
    `-proto voter.proto ` +
    `-d '{"citizen_card_number":"${citizen_card_number}"}' ` +
    `${HOST} voting.VoterRegistrationService/IssueVotingCredential`
  );

// ---------- AV ----------
exports.getCandidates = () =>
  run(
    `${GRPCURL} -insecure ` +
    `-import-path "${PROTO_DIR}" ` +
    `-proto voting.proto ` +
    `${HOST} voting.VotingService/GetCandidates`
  );

exports.submitVote = (voting_credential, candidate_id) =>
  run(
    `${GRPCURL} -insecure ` +
    `-import-path "${PROTO_DIR}" ` +
    `-proto voting.proto ` +
    `-d '{"voting_credential":"${voting_credential}","candidate_id":${candidate_id}}' ` +
    `${HOST} voting.VotingService/Vote`
  );

// ---------- AA ----------
exports.getResults = () =>
  run(
    `${GRPCURL} -insecure ` +
    `-import-path "${PROTO_DIR}" ` +
    `-proto voting.proto ` +
    `${HOST} voting.VotingService/GetResults`
  );
