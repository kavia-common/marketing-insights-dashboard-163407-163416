import { useCallback, useEffect, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * useAsync helps manage async calls with loading and error states.
 */
export function useAsync(asyncFn, deps = []) {
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(undefined);
  const [error, setError] = useState('');

  const run = useCallback(async (...args) => {
    setLoading(true); setError('');
    try {
      const v = await asyncFn(...args);
      setValue(v);
      return v;
    } catch (e) {
      setError(e?.message || 'Error');
      throw e;
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { run(); }, []); // initial

  return { loading, value, error, run, setValue };
}
