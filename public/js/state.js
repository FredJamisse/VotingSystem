const KEY = "voting_state_v1";

export function getState() {
  const raw = localStorage.getItem(KEY);
  return raw
    ? JSON.parse(raw)
    : {
        votingCredential: null,
        hasVoted: false
      };
}

export function setState(patch) {
  const next = { ...getState(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearState() {
  localStorage.removeItem(KEY);
}
