import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

// F-6 search field — instant EN/KR filtering, wired by the caller.
export default function SearchBar({ value, onChange, sx }) {
  return (
    <TextField
      size="small"
      placeholder="Search brand or expression..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        htmlInput: { 'aria-label': '위스키 검색' },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        },
      }}
      sx={{ minWidth: 160, flex: '1 1 180px', ...sx }}
    />
  );
}
