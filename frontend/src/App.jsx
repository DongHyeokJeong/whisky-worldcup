import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import useWhiskies from './hooks/useWhiskies';
import useTournament from './hooks/useTournament';
import { SelectionProvider } from './store/SelectionContext';
import { tokens } from './theme/whiskeyTheme';
import Picker from './components/picker/Picker';
import StageBar from './components/match/StageBar';
import Arena from './components/match/Arena';
import ChampionResult from './components/match/ChampionResult';
import DetailDialog from './components/detail/DetailDialog';
import { saveTournamentResult } from './services/api';

export default function App() {
  const { brands, distillery, items, loading, error } = useWhiskies();
  const tournament = useTournament();
  const [screen, setScreen] = useState('picker'); // 'picker' | 'tournament'
  const [matchDetailItem, setMatchDetailItem] = useState(null);

  function handleStart(chosenItems) {
    tournament.start(chosenItems);
    setScreen('tournament');
  }

  function handleEditLineup() {
    setScreen('picker');
  }

  function handleReplay() {
    tournament.replay();
  }

  // F-19/2차: best-effort result save once a champion is crowned (silently
  // ignored if the backend isn't running — the game itself never depends on it).
  function handleChampionReached(champion) {
    saveTournamentResult({
      championEn: champion.en,
      championKr: champion.kr,
      bracketSize: tournament.totalContestants,
      path: tournament.history,
    }).catch(() => {});
  }

  if (loading) {
    return (
      <Stack sx={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress sx={{ color: tokens.gold }} />
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack sx={{ minHeight: '100vh', px: 3, alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="error" sx={{ textAlign: 'center' }}>
          위스키 데이터를 불러오지 못했습니다: {error.message}
        </Typography>
      </Stack>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', px: 2, py: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ textAlign: 'center', mb: 2.5 }}>
        <Typography sx={{ fontSize: 10.5, letterSpacing: 4, textTransform: 'uppercase', color: tokens.gold, mb: 0.75, fontWeight: 600 }}>
          Whisky World Cup
        </Typography>
        <Typography variant="h1" sx={{ fontSize: 38, color: 'text.primary' }}>
          Choose Your <Box component="em" sx={{ color: tokens.goldBright, fontStyle: 'italic' }}>Champion</Box>
        </Typography>
      </Box>

      {screen === 'picker' && (
        <SelectionProvider brands={brands}>
          <Picker brands={brands} distillery={distillery} items={items} onStart={handleStart} />
        </SelectionProvider>
      )}

      {screen === 'tournament' && tournament.current && (
        <Box sx={{ width: '100%' }}>
          <StageBar stages={tournament.stages} activeIndex={tournament.activeStageIndex} />

          {tournament.current.type === 'match' && (
            <Arena
              key={`${tournament.current.a.id}-${tournament.current.b.id}`}
              a={tournament.current.a}
              b={tournament.current.b}
              roundSize={tournament.matchInfo.roundSize}
              matchNumber={tournament.matchInfo.matchNumber}
              totalMatches={tournament.matchInfo.totalMatches}
              onChoose={tournament.choose}
              onInfo={setMatchDetailItem}
            />
          )}

          {tournament.current.type === 'champion' && (
            <ChampionResultGate
              key={tournament.current.champion.id}
              champion={tournament.current.champion}
              history={tournament.history}
              onReached={handleChampionReached}
            />
          )}

          <Stack direction="row" spacing={1.25} sx={{ mt: 3.25, justifyContent: 'center' }}>
            <Button variant="outlined" onClick={handleEditLineup}>
              ← Edit lineup
            </Button>
            <Button variant="outlined" onClick={handleReplay}>
              Replay same lineup
            </Button>
          </Stack>
        </Box>
      )}

      <DetailDialog
        open={!!matchDetailItem}
        onClose={() => setMatchDetailItem(null)}
        item={matchDetailItem}
        distillery={matchDetailItem && matchDetailItem.brandIdx !== undefined ? distillery[brands[matchDetailItem.brandIdx]?.brand] : null}
        selected={false}
        onToggleSelect={null}
      />
    </Box>
  );
}

// Fires the result-save side effect exactly once per champion (remounted via
// `key={champion.id}`), without tangling useTournament's pure state machine
// with network calls.
function ChampionResultGate({ champion, history, onReached }) {
  useEffect(() => {
    onReached(champion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [champion.id]);
  return <ChampionResult champion={champion} history={history} />;
}
