import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import { stageLabel } from '../../utils/tournament';
import { tokens } from '../../theme/whiskeyTheme';

// F-17 round-progress chips (Round of N / Quarterfinal / Semifinal / Final).
export default function StageBar({ stages, activeIndex }) {
  return (
    <Stack direction="row" spacing={0.75} useFlexGap sx={{ my: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
      {stages.map((n, i) => {
        const isActive = i === activeIndex;
        const isDone = activeIndex === -1 || i < activeIndex;
        return (
          <Box
            key={n}
            sx={{
              fontSize: 11,
              fontWeight: isActive ? 700 : 500,
              px: 1.5,
              py: 0.6,
              borderRadius: 5,
              border: `1px solid ${isActive ? tokens.gold : isDone ? tokens.lineStrong : tokens.line}`,
              color: isActive ? tokens.bg0 : isDone ? tokens.gold : 'text.disabled',
              bgcolor: isActive ? tokens.gold : 'transparent',
              letterSpacing: 0.5,
            }}
          >
            {stageLabel(n)}
          </Box>
        );
      })}
    </Stack>
  );
}
