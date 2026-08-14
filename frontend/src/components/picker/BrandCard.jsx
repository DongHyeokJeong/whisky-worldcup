import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import PriceBandChip from '../common/PriceBandChip';
import { tokens } from '../../theme/whiskeyTheme';

// F-1 brand card + F-3 selection-state badge (none / partial / all).
export default function BrandCard({ brand, total, selectedCount, priceLo, priceHi, onClick }) {
  const state = selectedCount === 0 ? 'none' : selectedCount === total ? 'all' : 'some';

  return (
    <Card
      sx={{
        borderColor: state === 'all' ? tokens.gold : state === 'some' ? tokens.lineStrong : tokens.line,
        background:
          state === 'all'
            ? `linear-gradient(150deg, ${tokens.panelSolid}, rgba(138,39,31,0.14))`
            : tokens.panel,
      }}
    >
      <CardActionArea onClick={onClick} sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1.25 }}>
        <Box sx={{ fontSize: 21, width: 26, textAlign: 'center', flexShrink: 0 }}>{brand.icon}</Box>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            noWrap
            sx={{ fontSize: 14.5, fontWeight: 700, color: 'text.primary', lineHeight: 1.25 }}
          >
            {brand.brand}
          </Typography>
          <Typography noWrap sx={{ fontSize: 10.5, color: 'text.disabled', mt: 0.3 }}>
            {brand.kr} · {total} expressions
          </Typography>
          <Stack direction="row" spacing={0.5} sx={{ mt: 0.6, flexWrap: 'wrap' }}>
            <PriceBandChip p={priceLo} />
            {priceHi !== priceLo && (
              <>
                <Typography sx={{ color: 'text.disabled', fontSize: 9, alignSelf: 'center' }}>~</Typography>
                <PriceBandChip p={priceHi} />
              </>
            )}
          </Stack>
        </Box>
        <Box
          sx={{
            minWidth: 22,
            height: 22,
            px: 0.75,
            borderRadius: 11,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontWeight: 700,
            bgcolor: state === 'all' ? tokens.gold : state === 'some' ? tokens.sherry : tokens.bg0,
            color: state === 'all' ? tokens.bg0 : tokens.ink,
            border: `1px solid ${state === 'all' ? tokens.gold : state === 'some' ? tokens.sherry : tokens.line}`,
          }}
        >
          {selectedCount > 0 ? `${selectedCount}/${total}` : total}
        </Box>
      </CardActionArea>
    </Card>
  );
}
