import { useState, useEffect, useMemo } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import type { CoinMarket, PortfolioEntry, PortfolioWithLive } from '../types/crypto';

const STORAGE_KEY = 'crypto_portfolio';

export function usePortfolio(coins: CoinMarket[]) {
  const [portfolio, setPortfolio] = useState<PortfolioEntry[]>(() =>
    loadFromStorage<PortfolioEntry[]>(STORAGE_KEY, [])
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEY, portfolio);
  }, [portfolio]);

  const addEntry = (entry: PortfolioEntry) => {
    setPortfolio((prev) => {
      const idx = prev.findIndex((p) => p.id === entry.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = entry;
        return next;
      }
      return [...prev, entry];
    });
  };

  const removeEntry = (id: string) => {
    setPortfolio((prev) => prev.filter((p) => p.id !== id));
  };

  const enriched: PortfolioWithLive[] = useMemo(() => {
    return portfolio.map((p) => {
      const live = coins.find((c) => c.id === p.id);
      const price = live?.current_price ?? 0;
      const value = price * p.amount;
      const cost = p.buyPrice * p.amount;
      const roi = cost > 0 ? ((value - cost) / cost) * 100 : 0;
      const change24 = live?.price_change_percentage_24h ?? 0;
      return { ...p, price, value, cost, roi, change24, image: live?.image ?? p.image };
    });
  }, [portfolio, coins]);

  const totalValue = enriched.reduce((s, p) => s + p.value, 0);
  const totalCost = enriched.reduce((s, p) => s + p.cost, 0);
  const totalRoi = totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0;

  return {
    portfolio,
    enriched,
    totalValue,
    totalCost,
    totalRoi,
    addEntry,
    removeEntry,
  };
}
