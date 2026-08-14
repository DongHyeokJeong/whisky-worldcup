import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { tokens } from '../../theme/whiskeyTheme';

// F-21 trivia highlight box — only rendered when distillery.trivia exists (3.2: optional field).
export default function TriviaBox({ trivia, compact = false }) {
  if (!trivia) return null;
  return (
    <Box
      sx={{
        mt: compact ? 1.1 : 0,
        pt: compact ? 1.1 : 1.6,
        borderTop: compact ? `1px solid ${tokens.line}` : 'none',
        background: compact
          ? 'none'
          : `linear-gradient(150deg, rgba(216,169,85,0.1), rgba(138,39,31,0.08))`,
        border: compact ? 'none' : `1px solid ${tokens.line}`,
        borderRadius: compact ? 0 : 2.5,
        p: compact ? 0 : 1.8,
      }}
    >
      {!compact && (
        <Typography
          sx={{ fontSize: 10.5, letterSpacing: 1.5, textTransform: 'uppercase', color: tokens.goldBright, mb: 0.75, fontWeight: 700 }}
        >
          🥃 재미있는 이야기
        </Typography>
      )}
      <Typography sx={{ fontSize: compact ? 11.5 : 13, color: compact ? tokens.goldBright : 'text.primary', lineHeight: 1.55 }}>
        {compact && '🥃 '}
        {trivia}
      </Typography>
    </Box>
  );
}
