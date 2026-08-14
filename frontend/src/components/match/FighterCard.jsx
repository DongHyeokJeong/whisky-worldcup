import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PriceBandChip from '../common/PriceBandChip';
import { tokens } from '../../theme/whiskeyTheme';

// F-15 1:1 duel card + F-18 in-match detail button (hidden for custom items,
// which never carry brandIdx).
export default function FighterCard({ whisky, state, onClick, onInfo }) {
  const hasInfo = whisky.brandIdx !== undefined && whisky.brandIdx !== null;

  const interactive = state !== 'lose';

  return (
    <Box
      onClick={onClick}
      role="button"
      tabIndex={interactive ? 0 : -1}
      aria-label={`${whisky.en} 선택`}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      sx={{
        flex: 1,
        maxWidth: 290,
        minHeight: 300,
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(165deg, ${tokens.panelSolid}, ${tokens.bg0})`,
        border: `1px solid ${state === 'win' ? tokens.gold : tokens.line}`,
        borderRadius: 4,
        p: '26px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        cursor: state === 'lose' ? 'default' : 'pointer',
        opacity: state === 'lose' ? 0.22 : 1,
        transform: state === 'lose' ? 'scale(.93)' : 'none',
        pointerEvents: state === 'lose' ? 'none' : 'auto',
        boxShadow: state === 'win' ? `0 0 0 2px ${tokens.gold}` : 'none',
        transition: 'transform .13s ease, box-shadow .13s ease, border-color .13s ease, opacity .13s ease',
        '&:hover': state ? {} : { transform: 'translateY(-5px)', borderColor: tokens.gold },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: '0 0 auto 0',
          height: 5,
          background: `linear-gradient(90deg, ${tokens.goldBright}, ${tokens.sherry})`,
        },
      }}
    >
      {hasInfo && (
        <IconButton
          aria-label={`${whisky.en} 상세 정보`}
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            onInfo(whisky);
          }}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            width: 26,
            height: 26,
            border: `1px solid ${tokens.lineStrong}`,
            bgcolor: 'rgba(0,0,0,0.35)',
            color: tokens.gold,
            zIndex: 4,
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 14 }} />
        </IconButton>
      )}
      <Box
        sx={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: 1.2,
          textTransform: 'uppercase',
          color: tokens.gold,
          border: `1px solid ${tokens.lineStrong}`,
          px: 1.4,
          py: 0.5,
          borderRadius: 2,
          mb: 2.25,
        }}
      >
        {whisky.short}
      </Box>
      <Box sx={{ fontSize: 44, mb: 1.75 }}>{whisky.icon}</Box>
      <Typography variant="h5" sx={{ fontSize: 24, color: 'text.primary', lineHeight: 1.15 }}>
        {whisky.en}
      </Typography>
      <Typography sx={{ fontSize: 13.5, color: tokens.goldBright, mt: 1, fontWeight: 500 }}>{whisky.kr}</Typography>
      {!!whisky.p && (
        <Box sx={{ mt: 1.5 }}>
          <PriceBandChip p={whisky.p} />
        </Box>
      )}
      {whisky.country && (
        <Typography sx={{ fontSize: 11, color: 'text.disabled', mt: 1.75, letterSpacing: 1, textTransform: 'uppercase' }}>
          {whisky.country}
        </Typography>
      )}
    </Box>
  );
}
