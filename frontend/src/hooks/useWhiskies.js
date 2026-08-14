import { useEffect, useMemo, useState } from 'react';
import { fetchWhiskies } from '../services/api';

// Loads brands/distillery from whiskies.json and flattens brand+expression
// pairs into individual "items" the same way legacy-prototype/public/index.html did.
export default function useWhiskies() {
  const [brands, setBrands] = useState([]);
  const [distillery, setDistillery] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchWhiskies()
      .then((data) => {
        if (cancelled) return;
        setBrands(data.brands || []);
        setDistillery(data.distillery || {});
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(() => {
    const list = [];
    brands.forEach((b, bi) => {
      b.exps.forEach((e, ei) => {
        list.push({
          id: `${bi}-${ei}`,
          brandIdx: bi,
          en: `${b.brand} ${e.en}`,
          kr: `${b.kr} ${e.kr}`,
          note: e.note,
          p: e.p,
          cat: b.cat,
          short: b.cat,
          country: b.country,
          icon: b.icon,
        });
      });
    });
    return list;
  }, [brands]);

  const categories = useMemo(() => {
    const seen = [];
    brands.forEach((b) => {
      if (!seen.includes(b.cat)) seen.push(b.cat);
    });
    return seen;
  }, [brands]);

  return { brands, distillery, items, categories, loading, error };
}
