import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const SelectionContext = createContext(null);

const DEFAULT_BRANDS = 32; // default: flagship (first exp) of first 32 brands

export function SelectionProvider({ children, brands }) {
  const [selected, setSelected] = useState(() => new Set());
  const [customItems, setCustomItems] = useState([]);
  const [activeCat, setActiveCat] = useState('All');
  const [activeBand, setActiveBand] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [initialized, setInitialized] = useState(false);

  // Seed the default selection once brands finish loading (mirrors init() in the prototype).
  useEffect(() => {
    if (initialized || brands.length === 0) return;
    const seed = new Set();
    for (let bi = 0; bi < Math.min(DEFAULT_BRANDS, brands.length); bi++) seed.add(`${bi}-0`);
    setSelected(seed);
    setInitialized(true);
  }, [brands, initialized]);

  const toggleId = useCallback((id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setIdsSelected = useCallback((ids, on) => {
    setSelected((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
      return next;
    });
  }, []);

  const clearAll = useCallback(() => setSelected(new Set()), []);

  const applyIds = useCallback((ids) => setSelected(new Set(ids)), []);

  const addCustom = useCallback((text) => {
    const val = text.trim();
    if (!val) return;
    const id = 'c' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const item = { id, en: val, kr: val, note: '', p: 0, cat: 'Custom', short: 'Custom', country: '', icon: '✨' };
    setCustomItems((prev) => [...prev, item]);
    setSelected((prev) => new Set(prev).add(id));
    setActiveCat('All');
    setSearchTerm('');
  }, []);

  const value = useMemo(
    () => ({
      selected,
      customItems,
      activeCat,
      activeBand,
      searchTerm,
      setActiveCat,
      setActiveBand,
      setSearchTerm,
      toggleId,
      setIdsSelected,
      clearAll,
      applyIds,
      addCustom,
    }),
    [selected, customItems, activeCat, activeBand, searchTerm, toggleId, setIdsSelected, clearAll, applyIds, addCustom]
  );

  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error('useSelection must be used within a SelectionProvider');
  return ctx;
}
