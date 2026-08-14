import { useCallback, useMemo, useState } from 'react';
import { buildBracket, findNextMatch, allStages, shortStage } from '../utils/tournament';

// Tournament bracket state machine, ported from the imperative
// advance()/choose() pair in legacy-prototype/public/index.html but
// expressed as React state transitions (NF-3: React state only, no localStorage).
export default function useTournament() {
  const [totalContestants, setTotalContestants] = useState(0);
  const [lineup, setLineup] = useState([]);
  const [history, setHistory] = useState([]);
  const [current, setCurrent] = useState(null); // {type:'match'|'champion', ...}

  const resolveAndSet = useCallback((engineState) => {
    const result = findNextMatch(engineState);
    setCurrent(result);
    return result;
  }, []);

  const start = useCallback(
    (chosenItems) => {
      const { bracket, size } = buildBracket(chosenItems);
      setTotalContestants(size);
      setLineup(chosenItems);
      setHistory([]);
      resolveAndSet({ bracket, nextRound: [], matchIndex: 0 });
    },
    [resolveAndSet]
  );

  const replay = useCallback(() => start(lineup), [start, lineup]);

  const choose = useCallback(
    (winner, loser) => {
      if (!current || current.type !== 'match') return;
      setHistory((h) => [...h, { w: winner.en, l: loser.en, s: shortStage(current.bracket.length) }]);
      resolveAndSet({
        bracket: current.bracket,
        nextRound: [...current.nextRound, winner],
        matchIndex: current.matchIndex + 2,
      });
    },
    [current, resolveAndSet]
  );

  const stages = useMemo(() => allStages(totalContestants), [totalContestants]);

  const matchInfo = useMemo(() => {
    if (!current || current.type !== 'match') return null;
    const roundSize = current.bracket.length;
    const totalMatches = roundSize / 2;
    const matchNumber = current.matchIndex / 2 + 1;
    return { roundSize, totalMatches, matchNumber };
  }, [current]);

  const activeStageIndex = useMemo(() => {
    if (!current) return -1;
    const size = current.type === 'match' ? current.bracket.length : 1;
    return stages.indexOf(size);
  }, [current, stages]);

  return {
    totalContestants,
    current,
    history,
    stages,
    matchInfo,
    activeStageIndex,
    start,
    choose,
    replay,
  };
}
