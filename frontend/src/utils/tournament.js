// Bracket / tournament math ported from legacy-prototype/public/index.html

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function nextPow2(n) {
  let p = 1;
  while (p < n) p *= 2;
  return p;
}

export function stageLabel(c) {
  if (c === 2) return 'Final';
  if (c === 4) return 'Semifinal';
  if (c === 8) return 'Quarterfinal';
  return `Round of ${c}`;
}

export function shortStage(c) {
  if (c === 2) return 'F';
  if (c === 4) return 'SF';
  if (c === 8) return 'QF';
  return `R${c}`;
}

export function allStages(totalContestants) {
  const s = [];
  let n = totalContestants;
  while (n > 1) {
    s.push(n);
    n = Math.ceil(n / 2);
  }
  return s;
}

// Builds the initial bracket (shuffled items + null byes padded to next power of 2).
export function buildBracket(chosenItems) {
  const shuffled = shuffle(chosenItems);
  const size = nextPow2(shuffled.length);
  const bracket = shuffle(shuffled.concat(Array(size - shuffled.length).fill(null)));
  return { bracket, size };
}

// Advances through byes and returns the next live match (or the champion).
// Returns one of:
//   { type: 'match', a, b, bracket, matchIndex }
//   { type: 'champion', champion }
export function findNextMatch(state) {
  let { bracket, nextRound, matchIndex } = state;
  bracket = [...bracket];
  nextRound = [...nextRound];
  // eslint-disable-next-line no-constant-condition
  while (true) {
    if (bracket.length === 1) {
      return { type: 'champion', champion: bracket[0], bracket, nextRound, matchIndex };
    }
    if (matchIndex >= bracket.length) {
      bracket = nextRound;
      nextRound = [];
      matchIndex = 0;
      if (bracket.length === 1) {
        return { type: 'champion', champion: bracket[0], bracket, nextRound, matchIndex };
      }
      // A round's survivor count depends on how many byes landed by chance
      // (F-16), so it isn't guaranteed to stay even past round 1. An odd
      // count here would leave the last slot unpaired (bracket[i+1] ===
      // undefined) — give that contestant an automatic bye instead.
      if (bracket.length % 2 === 1) {
        nextRound.push(bracket[bracket.length - 1]);
        bracket = bracket.slice(0, -1);
      }
    }
    const a = bracket[matchIndex];
    const b = bracket[matchIndex + 1];
    if (a === null && b === null) {
      matchIndex += 2;
      continue;
    }
    if (a === null) {
      nextRound.push(b);
      matchIndex += 2;
      continue;
    }
    if (b === null) {
      nextRound.push(a);
      matchIndex += 2;
      continue;
    }
    return { type: 'match', a, b, bracket, nextRound, matchIndex };
  }
}
