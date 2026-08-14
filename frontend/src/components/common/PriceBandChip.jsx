import Chip from '@mui/material/Chip';
import { priceBandColors } from '../../theme/whiskeyTheme';

// Appendix B price band labels
export const BAND_LABELS = {
  1: { label: '~5만', dot: '💚' },
  2: { label: '5–10만', dot: '💙' },
  3: { label: '10–20만', dot: '💛' },
  4: { label: '20–30만', dot: '🧡' },
  5: { label: '30만+', dot: '❤️' },
};

// p=0 (custom items) render nothing per SPEC Appendix B.
export default function PriceBandChip({ p, size = 'small' }) {
  const band = BAND_LABELS[p];
  if (!band) return null;
  const color = priceBandColors[p];
  return (
    <Chip
      size={size}
      label={`${band.dot} ${band.label}`}
      sx={{
        color,
        borderColor: color,
        bgcolor: 'rgba(0,0,0,0.25)',
        border: '1px solid',
        fontWeight: 600,
        fontSize: '0.7rem',
      }}
    />
  );
}
