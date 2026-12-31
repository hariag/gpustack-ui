import { useCallback, useEffect, useRef, useState } from 'react';

// A slow file conversion or a late network chunk must not replace a newer result.
export function useMediaTask<T>() {
  const current = useRef<AbortController>();
  const [result, setResult] = useState<T>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);
  const stop = useCallback(() => {
    current.current?.abort();
    current.current = undefined;
    setLoading(false);
  }, []);
  const reset = useCallback(() => {
    stop();
    setError(undefined);
    setResult(undefined);
  }, [stop]);
  useEffect(() => () => current.current?.abort(), []);
  const run = useCallback(
    async (
      work: (signal: AbortSignal, update: (value: T) => void) => Promise<T>,
      fallback: string
    ) => {
      reset();
      const request = new AbortController();
      current.current = request;
      const update = (value: T) => {
        if (!request.signal.aborted) setResult(value);
      };
      setLoading(true);
      try {
        update(await work(request.signal, update));
      } catch (e) {
        if (!request.signal.aborted)
          setError((e instanceof Error && e.message) || fallback);
      } finally {
        if (current.current === request) {
          current.current = undefined;
          setLoading(false);
        }
      }
    },
    [reset]
  );
  return { result, error, setError, loading, run, stop, reset };
}
