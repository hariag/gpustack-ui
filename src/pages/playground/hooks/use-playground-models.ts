import { useCallback, useEffect, useRef, useState } from 'react';
import { queryModelsList } from '../apis';
import { getModelOCRProfile } from '../config/ocr';

/** Keep in-progress inputs and a valid last selection on a transient refresh error. */
export function usePlaygroundModels(category: string) {
  const [items, setItems] = useState<Global.BaseOption<string>[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const sequence = useRef(0);
  const refresh = useCallback(async () => {
    const id = ++sequence.current;
    setLoading(true);
    try {
      const res = await queryModelsList({
        // Some older OCR routes are published only as language models.
        categories: category === 'ocr' ? undefined : category,
        with_meta: true
      });
      if (sequence.current !== id) return;
      const list = (res.data || []).map(
        (item: { id: string; meta?: Record<string, unknown> }) => ({
          value: item.id,
          label: item.id,
          meta: item.meta
        })
      );
      setItems(
        category === 'ocr'
          ? list.filter((item: Global.BaseOption<string>) =>
              getModelOCRProfile(item)
            )
          : list
      );
      setFailed(false);
    } catch {
      if (sequence.current === id) setFailed(true);
    } finally {
      if (sequence.current === id) setLoading(false);
    }
  }, [category]);
  useEffect(() => {
    void refresh();
    return () => {
      sequence.current++;
    };
  }, [refresh]);
  return { items, loading, failed, refresh, category };
}
