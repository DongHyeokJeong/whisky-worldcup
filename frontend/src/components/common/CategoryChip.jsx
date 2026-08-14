import Chip from '@mui/material/Chip';
import { tokens } from '../../theme/whiskeyTheme';

// F-4/F-5 filter pill. `count` renders the small trailing number MUI Chip label.
export default function CategoryChip({ label, count, active, onClick, accentColor }) {
  return (
    <Chip
      onClick={onClick}
      label={
        <span>
          {label}
          {count !== undefined && (
            <span style={{ opacity: 0.65, fontSize: '0.7em', marginLeft: 4 }}> {count}</span>
          )}
        </span>
      }
      sx={{
        cursor: 'pointer',
        fontWeight: active ? 600 : 500,
        color: active ? tokens.bg0 : tokens.inkDim,
        bgcolor: active ? (accentColor || tokens.gold) : tokens.panel2,
        border: `1px solid ${active ? (accentColor || tokens.gold) : tokens.line}`,
        '&:hover': {
          bgcolor: active ? (accentColor || tokens.gold) : tokens.panel2,
          borderColor: active ? (accentColor || tokens.gold) : tokens.lineStrong,
        },
      }}
    />
  );
}
