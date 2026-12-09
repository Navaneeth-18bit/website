import { useContext, useEffect, useState } from 'react';
import { sanityClient } from '@/lib/sanity';
import { SiteContext } from '@/lib/siteContextDef';

export function useSiteData() {
  return useContext(SiteContext);
}

export function useSanityQuery<T>(
  query: string,
  params?: Record<string, unknown>,
  enabled = true,
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState<Error | null>(null);

  const paramsKey = params ? JSON.stringify(params) : '';

  useEffect(() => {
    if (!enabled) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;
    setData(null);
    setLoading(true);
    setError(null);

    sanityClient
      .fetch<T>(query, params ?? {})
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err : new Error('Failed to load content'));
        setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, paramsKey, enabled]);

  return { data, loading, error };
}
