import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';
import PriceBandChip from '../common/PriceBandChip';
import TriviaBox from './TriviaBox';
import { tokens } from '../../theme/whiskeyTheme';

function Section({ title, children }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography sx={{ fontSize: 10.5, letterSpacing: 1.5, textTransform: 'uppercase', color: tokens.gold, mb: 0.75, fontWeight: 700 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

// F-21 detail dialog + F-22 add/remove-from-lineup toggle (only shown when
// `onToggleSelect` is provided — hidden during match play per F-18).
export default function DetailDialog({ open, onClose, item, distillery, selected, onToggleSelect }) {
  if (!item) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth aria-labelledby="detail-dialog-title">
      <Box
        sx={{
          position: 'relative',
          p: '26px 22px 18px',
          textAlign: 'center',
          background: `linear-gradient(160deg, ${tokens.panelSolid}, ${tokens.bg0})`,
          borderBottom: `1px solid ${tokens.line}`,
        }}
      >
        <IconButton
          aria-label="닫기"
          onClick={onClose}
          size="small"
          sx={{ position: 'absolute', top: 10, right: 12, color: 'text.secondary' }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
        <Box sx={{ fontSize: 40 }}>{item.icon}</Box>
        <Typography id="detail-dialog-title" variant="h5" sx={{ color: tokens.goldBright, mt: 0.75, lineHeight: 1.15 }}>
          {item.en}
        </Typography>
        <Typography sx={{ fontSize: 14, color: 'text.primary', mt: 0.5 }}>{item.kr}</Typography>
        <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 1.5, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          <PriceBandChip p={item.p} />
          <Box
            sx={{
              fontSize: 10,
              fontWeight: 600,
              px: 1.1,
              py: 0.4,
              borderRadius: 11,
              border: `1px solid ${tokens.lineStrong}`,
              color: 'text.primary',
            }}
          >
            {item.cat}
          </Box>
        </Stack>
      </Box>

      <Box sx={{ p: '18px 22px 24px' }}>
        {item.note && (
          <Section title="이 표현의 특징">
            <Typography sx={{ fontSize: 13, color: 'text.primary', lineHeight: 1.6 }}>{item.note}</Typography>
          </Section>
        )}

        {distillery && (
          <>
            <Section title="증류소">
              <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
                <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                  📍 <b style={{ color: tokens.ink, fontWeight: 600 }}>{distillery.region}</b>
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                  🏛 설립 <b style={{ color: tokens.ink, fontWeight: 600 }}>{distillery.founded}</b>
                </Typography>
              </Stack>
            </Section>
            <Section title="증류소 이야기">
              <Typography sx={{ fontSize: 13, color: 'text.primary', lineHeight: 1.6 }}>{distillery.character}</Typography>
            </Section>
            <Section title="테이스팅 노트 · 하우스 스타일">
              <Typography sx={{ fontSize: 13, color: 'text.primary', lineHeight: 1.6 }}>{distillery.style}</Typography>
            </Section>
            {distillery.trivia && (
              <Box sx={{ mb: 0 }}>
                <TriviaBox trivia={distillery.trivia} />
              </Box>
            )}
          </>
        )}

        {onToggleSelect && (
          <Button
            fullWidth
            onClick={onToggleSelect}
            variant={selected ? 'outlined' : 'contained'}
            color="primary"
            sx={{ mt: 1.5, py: 1.4 }}
          >
            {selected ? '✓ 출전 명단에서 제외' : '출전 명단에 추가'}
          </Button>
        )}
      </Box>
    </Dialog>
  );
}
