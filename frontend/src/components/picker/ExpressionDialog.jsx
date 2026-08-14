import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckIcon from '@mui/icons-material/Check';
import PriceBandChip from '../common/PriceBandChip';
import DistilleryInfo from '../detail/DistilleryInfo';
import { tokens } from '../../theme/whiskeyTheme';

// F-2 brand → expression selection dialog.
export default function ExpressionDialog({ open, onClose, brand, items, selected, distillery, onToggleItem, onSelectAll, onDeselectAll, onOpenDetail }) {
  if (!brand) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth aria-labelledby="expression-dialog-title" scroll="paper">
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          bgcolor: tokens.bg1,
          borderBottom: `1px solid ${tokens.line}`,
          p: '18px 20px 14px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 1.5,
          zIndex: 2,
        }}
      >
        <Box sx={{ fontSize: 28 }}>{brand.icon}</Box>
        <Box sx={{ flex: 1 }}>
          <Typography id="expression-dialog-title" variant="h5" sx={{ fontSize: 24, color: 'text.primary' }}>
            {brand.brand}
          </Typography>
          <Typography sx={{ fontSize: 11.5, color: 'text.secondary', mt: 0.25 }}>
            {brand.kr} · {brand.cat} · {brand.country}
          </Typography>
        </Box>
        <IconButton aria-label="닫기" onClick={onClose} size="small" sx={{ color: 'text.secondary' }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <DistilleryInfo distillery={distillery} />

      <Stack direction="row" spacing={1} sx={{ px: 2.5, pb: 1.5 }}>
        <Button size="small" variant="outlined" onClick={onSelectAll} aria-label={`${brand.brand} 전체 선택`}>
          Select all {items.length}
        </Button>
        <Button size="small" variant="outlined" onClick={onDeselectAll} aria-label={`${brand.brand} 전체 해제`}>
          Deselect all
        </Button>
      </Stack>

      <Stack spacing={0.9} sx={{ px: 2.5, pb: 2.5 }}>
        {items.map((it) => {
          const on = selected.has(it.id);
          return (
            <Box
              key={it.id}
              onClick={() => onToggleItem(it.id)}
              sx={{
                position: 'relative',
                border: `1px solid ${on ? tokens.gold : tokens.line}`,
                borderRadius: 2.25,
                bgcolor: on ? tokens.panelSolid : tokens.panel,
                backgroundImage: on ? `linear-gradient(150deg, ${tokens.panelSolid}, rgba(138,39,31,0.14))` : 'none',
                p: '11px 78px 11px 13px',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: 'text.primary' }}>{it.en}</Typography>
              <Typography sx={{ fontSize: 11.5, color: tokens.goldBright, mt: 0.25 }}>{it.kr}</Typography>
              {it.note && (
                <Typography sx={{ fontSize: 10.5, color: 'text.disabled', mt: 0.35, lineHeight: 1.4 }}>{it.note}</Typography>
              )}
              <Box sx={{ mt: 0.75 }}>
                <PriceBandChip p={it.p} />
              </Box>
              <IconButton
                aria-label={`${it.en} 상세 정보`}
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetail(it.id);
                }}
                sx={{
                  position: 'absolute',
                  top: '50%',
                  right: 40,
                  transform: 'translateY(-50%)',
                  width: 22,
                  height: 22,
                  border: `1px solid ${tokens.lineStrong}`,
                  bgcolor: tokens.bg0,
                  color: tokens.gold,
                }}
              >
                <InfoOutlinedIcon sx={{ fontSize: 13 }} />
              </IconButton>
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  right: 12,
                  transform: 'translateY(-50%)',
                  width: 18,
                  height: 18,
                  borderRadius: '5px',
                  border: `1px solid ${on ? tokens.gold : tokens.inkFaint}`,
                  bgcolor: on ? tokens.gold : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {on && <CheckIcon sx={{ fontSize: 13, color: tokens.bg0 }} />}
              </Box>
            </Box>
          );
        })}
      </Stack>
    </Dialog>
  );
}
