import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import { tokens } from '../../theme/whiskeyTheme';
import { useSelection } from '../../store/SelectionContext';
import { nextPow2 } from '../../utils/tournament';
import { PRESETS, pickVariety, categoryList } from '../../utils/presets';
import SearchBar from '../common/SearchBar';
import CategoryChip from '../common/CategoryChip';
import BrandCard from './BrandCard';
import ExpressionDialog from './ExpressionDialog';
import PresetPanel from './PresetPanel';
import DetailDialog from '../detail/DetailDialog';

export default function Picker({ brands, distillery, items, onStart }) {
  const sel = useSelection();
  const [presetSize, setPresetSize] = useState(32);
  const [openBrandIdx, setOpenBrandIdx] = useState(null);
  const [detailItemId, setDetailItemId] = useState(null);
  const [customText, setCustomText] = useState('');

  const categories = useMemo(() => categoryList(brands), [brands]);

  const itemsByBrand = useMemo(() => {
    const map = new Map();
    items.forEach((it) => {
      if (!map.has(it.brandIdx)) map.set(it.brandIdx, []);
      map.get(it.brandIdx).push(it);
    });
    return map;
  }, [items]);

  const visibleBrandIdxs = useMemo(() => {
    const term = sel.searchTerm.toLowerCase();
    return brands
      .map((b, i) => i)
      .filter((i) => {
        const b = brands[i];
        if (sel.activeCat !== 'All' && b.cat !== sel.activeCat) return false;
        if (sel.activeBand !== 0 && !b.exps.some((e) => e.p === sel.activeBand)) return false;
        if (sel.searchTerm) {
          const hitBrand = b.brand.toLowerCase().includes(term) || b.kr.includes(sel.searchTerm);
          const hitExp = b.exps.some(
            (e) => (b.brand + ' ' + e.en).toLowerCase().includes(term) || (b.kr + ' ' + e.kr).includes(sel.searchTerm)
          );
          if (!hitBrand && !hitExp) return false;
        }
        return true;
      });
  }, [brands, sel.activeCat, sel.activeBand, sel.searchTerm]);

  const visibleCustomItems = useMemo(() => {
    if (sel.activeCat !== 'All' && sel.activeCat !== 'Custom') return [];
    const term = sel.searchTerm.toLowerCase();
    return sel.customItems.filter((ci) => !sel.searchTerm || ci.en.toLowerCase().includes(term) || ci.kr.includes(sel.searchTerm));
  }, [sel.customItems, sel.activeCat, sel.searchTerm]);

  const selectedCount = sel.selected.size;
  const bracketSize = nextPow2(Math.max(selectedCount, 2));
  const cleanBracket = selectedCount >= 2 && selectedCount === bracketSize;

  const openBrand = openBrandIdx !== null ? brands[openBrandIdx] : null;
  const openBrandItems = openBrandIdx !== null ? itemsByBrand.get(openBrandIdx) || [] : [];

  const detailItem = detailItemId
    ? items.find((it) => it.id === detailItemId) || sel.customItems.find((it) => it.id === detailItemId)
    : null;
  const detailBrand = detailItem && detailItem.brandIdx !== undefined ? brands[detailItem.brandIdx] : null;

  function handleApplyPreset(key) {
    const ids = PRESETS[key].fn(items, brands, presetSize);
    sel.applyIds(ids);
  }

  function handleApplyCategoryPreset(cat) {
    const ids = pickVariety(items, brands, presetSize, cat);
    sel.applyIds(ids);
  }

  function handleStart() {
    if (selectedCount < 2) return;
    const all = items.concat(sel.customItems);
    const chosen = all.filter((it) => sel.selected.has(it.id));
    onStart(chosen);
  }

  function submitCustom() {
    sel.addCustom(customText);
    setCustomText('');
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 860, mx: 'auto' }}>
      {/* F-8/F-9/F-10 toolbar */}
      <Stack
        direction="row"
        spacing={1.5}
        useFlexGap
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          bgcolor: tokens.bg1,
          border: `1px solid ${tokens.line}`,
          borderRadius: 3,
          p: '12px 16px',
          mb: 2.25,
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Stack direction="row" spacing={0.9} sx={{ mr: 'auto', alignItems: 'baseline' }}>
          <Typography variant="h4" sx={{ fontSize: 30, color: tokens.goldBright, lineHeight: 1 }}>
            {selectedCount}
          </Typography>
          <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>whiskies selected</Typography>
        </Stack>
        <Box
          sx={{
            fontSize: 11,
            fontWeight: 600,
            px: 1.25,
            py: 0.5,
            borderRadius: 5,
            bgcolor: selectedCount < 2 ? 'transparent' : cleanBracket ? tokens.gold : tokens.sherry,
            color: selectedCount < 2 ? 'text.disabled' : cleanBracket ? tokens.bg0 : tokens.ink,
          }}
        >
          {selectedCount < 2 ? '—' : cleanBracket ? `Round of ${bracketSize}` : `${bracketSize}-bracket`}
        </Box>
        <SearchBar value={sel.searchTerm} onChange={sel.setSearchTerm} />
        <Button size="small" variant="outlined" onClick={sel.clearAll}>
          Clear all
        </Button>
        <Button size="small" variant="contained" color="primary" disabled={selectedCount < 2} onClick={handleStart}>
          Start ▸
        </Button>
      </Stack>

      <PresetPanel
        size={presetSize}
        onSizeChange={setPresetSize}
        categories={categories}
        onApplyPreset={handleApplyPreset}
        onApplyCategoryPreset={handleApplyCategoryPreset}
      />

      {/* F-4 category filter */}
      <Stack direction="row" spacing={0.9} useFlexGap sx={{ mb: 2.25, flexWrap: 'wrap' }}>
        <CategoryChip label="All" count={brands.length} active={sel.activeCat === 'All'} onClick={() => sel.setActiveCat('All')} />
        {categories.map((c) => (
          <CategoryChip
            key={c}
            label={c}
            count={brands.filter((b) => b.cat === c).length}
            active={sel.activeCat === c}
            onClick={() => sel.setActiveCat(c)}
          />
        ))}
      </Stack>

      {/* F-5 price band filter */}
      <Stack direction="row" spacing={0.9} useFlexGap sx={{ mb: 0.5, flexWrap: 'wrap', alignItems: 'center' }}>
        <Typography sx={{ fontSize: 10.5, letterSpacing: 1, textTransform: 'uppercase', color: 'text.disabled', mr: 0.5 }}>
          Price
        </Typography>
        <CategoryChip label="All" active={sel.activeBand === 0} onClick={() => sel.setActiveBand(0)} />
        {[1, 2, 3, 4, 5].map((p) => (
          <CategoryChip
            key={p}
            label={{ 1: '💚 ~5만', 2: '💙 5–10만', 3: '💛 10–20만', 4: '🧡 20–30만', 5: '❤️ 30만+' }[p]}
            active={sel.activeBand === p}
            onClick={() => sel.setActiveBand(p)}
          />
        ))}
      </Stack>
      <Typography sx={{ fontSize: 10.5, color: 'text.disabled', mt: 0.5, mb: 2.25, lineHeight: 1.5 }}>
        가격대는 국내 소매가(700ml) 기준 대략적 추정이며 시점·매장에 따라 달라질 수 있어요.
      </Typography>

      {/* F-1 brand grid */}
      <Grid container spacing={1.25}>
        {visibleBrandIdxs.map((bi) => {
          const b = brands[bi];
          const brandItems = itemsByBrand.get(bi) || [];
          const total = brandItems.length;
          const selectedInBrand = brandItems.filter((it) => sel.selected.has(it.id)).length;
          const ps = b.exps.map((e) => e.p);
          const lo = Math.min(...ps);
          const hi = Math.max(...ps);
          return (
            <Grid key={bi} size={{ xs: 12, sm: 6, md: 4 }}>
              <BrandCard
                brand={b}
                total={total}
                selectedCount={selectedInBrand}
                priceLo={lo}
                priceHi={hi}
                onClick={() => setOpenBrandIdx(bi)}
              />
            </Grid>
          );
        })}
        {visibleCustomItems.map((ci) => {
          const on = sel.selected.has(ci.id);
          return (
            <Grid key={ci.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                onClick={() => sel.toggleId(ci.id)}
                sx={{
                  cursor: 'pointer',
                  border: `1px solid ${on ? tokens.gold : tokens.line}`,
                  borderRadius: 3,
                  bgcolor: tokens.panel,
                  p: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                }}
              >
                <Box sx={{ fontSize: 21 }}>✨</Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography noWrap sx={{ fontSize: 14.5, fontWeight: 700, color: 'text.primary' }}>
                    {ci.en}
                  </Typography>
                  <Typography sx={{ fontSize: 10.5, color: 'text.disabled' }}>Custom</Typography>
                </Box>
                <Typography sx={{ fontWeight: 700, color: on ? tokens.gold : 'text.disabled' }}>{on ? '✓' : '+'}</Typography>
              </Box>
            </Grid>
          );
        })}
        {visibleBrandIdxs.length === 0 && visibleCustomItems.length === 0 && (
          <Grid size={12}>
            <Typography sx={{ textAlign: 'center', color: 'text.disabled', fontSize: 13, py: 4 }}>
              No match for &quot;{sel.searchTerm}&quot;.
            </Typography>
          </Grid>
        )}
      </Grid>

      {/* F-7 custom add */}
      <Stack direction="row" spacing={1} sx={{ mt: 2.25 }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Add your own — e.g. Springbank 21"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              submitCustom();
            }
          }}
          slotProps={{ htmlInput: { maxLength: 44, 'aria-label': '커스텀 위스키 추가' } }}
        />
        <Button variant="outlined" onClick={submitCustom}>
          + Add
        </Button>
      </Stack>

      {/* F-10 bottom CTA */}
      <Stack spacing={1.1} sx={{ mt: 3.25, alignItems: 'center' }}>
        <Button variant="contained" color="primary" size="large" disabled={selectedCount < 2} onClick={handleStart} sx={{ px: 5, py: 1.5 }}>
          Start Tournament
        </Button>
        <Typography sx={{ fontSize: 11.5, color: 'text.secondary', textAlign: 'center', maxWidth: 460, lineHeight: 1.6 }}>
          {selectedCount < 2 ? (
            <>
              Pick at least <b>2</b> whiskies. Tap a brand to choose specific bottlings.
            </>
          ) : !cleanBracket ? (
            <>
              <b>{selectedCount}</b> picked → runs as a <b>{bracketSize}-slot bracket</b> with some auto byes.
            </>
          ) : (
            <>
              A clean <b>{selectedCount}-whisky</b> knockout. Good luck.
            </>
          )}
        </Typography>
      </Stack>

      <ExpressionDialog
        open={openBrandIdx !== null}
        onClose={() => setOpenBrandIdx(null)}
        brand={openBrand}
        items={openBrandItems}
        selected={sel.selected}
        distillery={openBrand ? distillery[openBrand.brand] : null}
        onToggleItem={sel.toggleId}
        onSelectAll={() => sel.setIdsSelected(openBrandItems.map((it) => it.id), true)}
        onDeselectAll={() => sel.setIdsSelected(openBrandItems.map((it) => it.id), false)}
        onOpenDetail={(id) => setDetailItemId(id)}
      />

      <DetailDialog
        open={!!detailItemId}
        onClose={() => setDetailItemId(null)}
        item={detailItem}
        distillery={detailBrand ? distillery[detailBrand.brand] : null}
        selected={detailItem ? sel.selected.has(detailItem.id) : false}
        onToggleSelect={detailItem ? () => sel.toggleId(detailItem.id) : null}
      />
    </Box>
  );
}
