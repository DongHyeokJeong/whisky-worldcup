import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { stageLabel } from '../../utils/tournament';
import { tokens } from '../../theme/whiskeyTheme';
import FighterCard from './FighterCard';

const ADVANCE_DELAY_MS = 280;

// F-15/F-16/F-18 — one live 1:1 duel. Mount with a `key` derived from the
// match pairing so the win/lose animation state resets between matches.
export default function Arena({ a, b, roundSize, matchNumber, totalMatches, onChoose, onInfo }) {
  const [winnerId, setWinnerId] = useState(null);

  function handlePick(winner, loser) {
    if (winnerId) return;
    setWinnerId(winner.id);
    setTimeout(() => onChoose(winner, loser), ADVANCE_DELAY_MS);
  }

  return (
    <Box>
      <Typography sx={{ fontSize: 12, color: 'text.secondary', textAlign: 'center', mb: 1.75, letterSpacing: 0.5 }}>
        {stageLabel(roundSize)} · Match {matchNumber} of {totalMatches}
      </Typography>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ width: '100%', maxWidth: 680, mx: 'auto', alignItems: 'stretch', justifyContent: 'center' }}
      >
        <FighterCard
          whisky={a}
          state={winnerId ? (winnerId === a.id ? 'win' : 'lose') : null}
          onClick={() => handlePick(a, b)}
          onInfo={onInfo}
        />
        <Typography
          sx={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontStyle: 'italic',
            fontSize: 26,
            color: tokens.sherry,
            alignSelf: 'center',
            flexShrink: 0,
          }}
        >
          vs
        </Typography>
        <FighterCard
          whisky={b}
          state={winnerId ? (winnerId === b.id ? 'win' : 'lose') : null}
          onClick={() => handlePick(b, a)}
          onInfo={onInfo}
        />
      </Stack>
    </Box>
  );
}
