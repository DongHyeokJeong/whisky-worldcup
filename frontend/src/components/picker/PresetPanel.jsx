import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';
import Grid from '@mui/material/Grid';
import ButtonBase from '@mui/material/ButtonBase';
import { PRESETS, CAT_ICON } from '../../utils/presets';
import { tokens } from '../../theme/whiskeyTheme';

function PresetButton({ label, desc, onClick, small }) {
  return (
    <ButtonBase
      onClick={onClick}
      sx={{
        display: 'block',
        textAlign: 'left',
        width: '100%',
        bgcolor: tokens.panel,
        border: `1px solid ${tokens.line}`,
        borderRadius: 2.25,
        p: '10px 12px',
        '&:hover': { borderColor: tokens.gold, bgcolor: tokens.panelSolid },
      }}
    >
      <Typography sx={{ fontSize: small ? 12 : 13, fontWeight: 700, color: 'text.primary' }}>{label}</Typography>
      <Typography sx={{ fontSize: 10.5, color: 'text.disabled', mt: 0.25 }}>{desc}</Typography>
    </ButtonBase>
  );
}

// F-11~F-14 auto-lineup preset panel.
export default function PresetPanel({ size, onSizeChange, categories, onApplyPreset, onApplyCategoryPreset }) {
  return (
    <Box sx={{ border: `1px solid ${tokens.line}`, borderRadius: 3, bgcolor: tokens.panel2, p: '14px 16px', mb: 2.25 }}>
      <Stack direction="row" spacing={1.5} useFlexGap sx={{ mb: 1.5, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700, color: 'text.primary' }}>
          ⚡ 자동 대진 생성
          <Typography component="span" sx={{ fontWeight: 400, color: 'text.secondary', fontSize: 11, ml: 0.75 }}>
            버튼 한 번으로 출전 명단을 채워요
          </Typography>
        </Typography>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={size}
          onChange={(e, val) => val !== null && onSizeChange(val)}
          aria-label="대진 규모 선택"
        >
          {[16, 32, 64].map((s) => (
            <ToggleButton key={s} value={s} sx={{ px: 1.75, fontWeight: 600 }}>
              {s}강
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Stack>

      <Grid container spacing={1}>
        {Object.entries(PRESETS).map(([key, p]) => (
          <Grid key={key} size={{ xs: 6, sm: 4, md: 3 }}>
            <PresetButton label={p.label} desc={p.desc} onClick={() => onApplyPreset(key)} />
          </Grid>
        ))}
      </Grid>

      <Typography sx={{ fontSize: 10.5, letterSpacing: 1, textTransform: 'uppercase', color: 'text.disabled', mt: 1.75, mb: 1 }}>
        카테고리별 자동 생성
      </Typography>
      <Grid container spacing={1}>
        {categories.map((cat) => (
          <Grid key={cat} size={{ xs: 6, sm: 4, md: 3 }}>
            <PresetButton
              small
              label={`${CAT_ICON[cat] || '🥃'} ${cat}`}
              desc="이 카테고리만"
              onClick={() => onApplyCategoryPreset(cat)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
