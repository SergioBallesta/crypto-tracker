import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchTopCoins } from '../services/coingecko';
import type { CoinMarket, Currency } from '../types/crypto';

const REFRESH_MS = 90_000;

export function useCryptoAPI(currency: Currency) {
  const [coins, setCoins] = useState<CoinMarket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchTopCoins(currency);
      setCoins(data);
      setLastUpdate(new Date());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, [currency]);

  useEffect(() => {
    setLoading(true);
    load();
    timer.current = setInterval(load, REFRESH_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [load]);

  return { coins, loading, error, lastUpdate, refresh: load };
}
