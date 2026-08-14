import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { tokens } from '../../theme/whiskeyTheme';
import TriviaBox from './TriviaBox';

// F-2: compact distillery panel shown at the top of the brand → expression dialog
// (region · founded · character · style · trivia).
export default function DistilleryInfo({ distillery }) {
  if (!distillery) return null;
  const { region, founded, character, style, trivia } = distillery;
  return (
    <Box sx={{ mx: 2.5, mb: 1.5, p: '13px 15px', bgcolor: tokens.panel2, border: `1px solid ${tokens.line}`, borderRadius: 2.5 }}>
      <Stack direction="row" spacing={1.75} useFlexGap sx={{ mb: 1, flexWrap: 'wrap' }}>
        <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>
          📍 <b style={{ color: tokens.goldBright, fontWeight: 600 }}>{region}</b>
        </Typography>
        <Typography sx={{ fontSize: 11.5, color: 'text.secondary' }}>
          🏛 설립 <b style={{ color: tokens.goldBright, fontWeight: 600 }}>{founded}</b>
        </Typography>
      </Stack>
      <Typography sx={{ fontSize: 12, color: 'text.primary', lineHeight: 1.55, mb: 0.9 }}>{character}</Typography>
      <Typography sx={{ fontSize: 11.5, color: 'text.secondary', lineHeight: 1.5 }}>
        <b style={{ color: tokens.gold, fontWeight: 600 }}>테이스팅 경향</b> · {style}
      </Typography>
      <TriviaBox trivia={trivia} compact />
    </Box>
  );
}
