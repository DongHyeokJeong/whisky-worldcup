import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// F-19 champion card + "Road to victory" round-by-round history.
export default function ChampionResult({ champion, history }) {
  const rows = [...history].reverse();

  return (
    <Box sx={{ textAlign: 'center', maxWidth: 440, mx: 'auto' }}>
      <Box sx={{ fontSize: 46, mb: 0.5 }}>👑</Box>
      <Typography sx={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'text.secondary', mb: 1.75 }}>
        Champion
      </Typography>
      <Box
        sx={{
          background: 'linear-gradient(160deg, #2c1c12, rgba(138,39,31,0.35))',
          border: '1px solid #d8a955',
          borderRadius: 4.5,
          p: '34px 26px',
          mb: 2.75,
          boxShadow: '0 0 48px rgba(216,169,85,0.22)',
        }}
      >
        <Box sx={{ fontSize: 40, mb: 1.25 }}>{champion.icon}</Box>
        <Typography variant="h4" sx={{ fontSize: 32, color: '#f0c877', lineHeight: 1.1 }}>
          {champion.en}
        </Typography>
        <Typography sx={{ fontSize: 15, color: 'text.primary', mt: 1 }}>{champion.kr}</Typography>
        <Typography sx={{ fontSize: 11.5, color: '#d8a955', mt: 1.75, letterSpacing: 1 }}>
          {champion.short}
          {champion.country ? ` · ${champion.country}` : ''}
        </Typography>
      </Box>

      {rows.length > 0 && (
        <>
          <Typography sx={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'text.secondary', mb: 1 }}>
            Road to victory
          </Typography>
          <Stack
            spacing={0.4}
            sx={{
              textAlign: 'left',
              fontSize: 12,
              maxHeight: 170,
              overflowY: 'auto',
              bgcolor: 'rgba(49,32,20,0.34)',
              border: '1px solid rgba(214,168,92,0.22)',
              borderRadius: 2.5,
              p: '12px 14px',
            }}
          >
            {rows.map((h, i) => (
              <Stack key={i} direction="row" spacing={1.25} sx={{ py: 0.4, justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography sx={{ color: '#f0c877', fontWeight: 600, fontSize: 12 }}>{h.w}</Typography>
                <Typography sx={{ color: 'text.disabled', fontSize: 12, textDecoration: 'line-through', flex: 1, textAlign: 'center' }}>
                  {h.l}
                </Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: 10, minWidth: 34, textAlign: 'right' }}>{h.s}</Typography>
              </Stack>
            ))}
          </Stack>
        </>
      )}
    </Box>
  );
}
