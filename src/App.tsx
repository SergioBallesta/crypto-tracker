import { useState, useEffect, useMemo } from 'react';
import { AppContext, darkTheme, lightTheme } from './types/theme';
import { useCryptoAPI } from './hooks/useCryptoAPI';
import { usePortfolio } from './hooks/usePortfolio';
import { loadFromStorage, saveToStorage } from './utils/storage';
import { SearchBar } from './components/SearchBar';
import { CoinCard } from './components/CoinCard';
import { CurrencyToggle } from './components/CurrencyToggle';
import { Portfolio } from './components/Portfolio';
import type { Currency } from './types/crypto';

type Tab = 'market' | 'favorites' | 'portfolio';

export default function App() {
  const [dark, setDark] = useState(() => loadFromStorage('crypto_dark', true));
  const [currency, setCurrency] = useState<Currency>(() => loadFromStorage('crypto_currency', 'usd'));
  const [tab, setTab] = useState<Tab>('market');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => loadFromStorage('crypto_favs', []));

  const { coins, loading, error, lastUpdate, refresh } = useCryptoAPI(currency);
  const { enriched, totalValue, totalCost, totalRoi, addEntry, removeEntry, portfolio } = usePortfolio(coins);

  // Persist settings
  useEffect(() => { saveToStorage('crypto_dark', dark); }, [dark]);
  useEffect(() => { saveToStorage('crypto_currency', currency); }, [currency]);
  useEffect(() => { saveToStorage('crypto_favs', favorites); }, [favorites]);

  const toggleFav = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const theme = dark ? darkTheme : lightTheme;

  const displayed = useMemo(() => {
    if (!search.trim()) return coins;
    const q = search.toLowerCase();
    return coins.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
    );
  }, [coins, search]);

  const favCoins = useMemo(
    () => coins.filter((c) => favorites.includes(c.id)),
    [coins, favorites]
  );

  const tabs: { id: Tab; label: string; icon: string; badge?: number }[] = [
    { id: 'market', label: 'Mercado', icon: '📈' },
    { id: 'favorites', label: 'Favoritos', icon: '★', badge: favorites.length || undefined },
    { id: 'portfolio', label: 'Cartera', icon: '💼', badge: portfolio.length || undefined },
  ];

  return (
    <AppContext.Provider value={{ theme, dark, currency }}>
      <div
        style={{
          minHeight: '100vh',
          background: theme.bg,
          color: theme.text,
          fontFamily: "'JetBrains Mono', 'SF Mono', 'Fira Code', 'Cascadia Code', monospace",
          fontSize: 13,
          transition: 'background 0.3s, color 0.3s',
        }}
      >
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '12px 16px' }}>
          {/* ─── HEADER ─── */}
          <header
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 0',
              borderBottom: `1px solid ${theme.border}`,
              marginBottom: 12,
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: -1,
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.green})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ◈ CRYP.TO
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <CurrencyToggle value={currency} onChange={setCurrency} />
              <button
                onClick={() => setDark(!dark)}
                title="Cambiar tema"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  border: `1px solid ${theme.border}`,
                  background: 'transparent',
                  color: theme.textDim,
                  cursor: 'pointer',
                  fontSize: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'inherit',
                }}
              >
                {dark ? '☀' : '☾'}
              </button>
            </div>
          </header>

          {/* ─── TABS ─── */}
          <div
            style={{
              display: 'flex',
              gap: 4,
              marginBottom: 14,
              background: theme.surface,
              borderRadius: 10,
              padding: 3,
            }}
          >
            {tabs.map((tb) => (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 8,
                  border: 'none',
                  background: tab === tb.id ? theme.card : 'transparent',
                  color: tab === tb.id ? theme.accent : theme.textDim,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 700,
                  fontFamily: 'inherit',
                  boxShadow: tab === tb.id ? theme.glow : 'none',
                  transition: 'all 0.2s',
                }}
              >
                {tb.icon} {tb.label}
                {tb.badge != null && tb.badge > 0 && (
                  <span style={{ marginLeft: 4, fontSize: 10, opacity: 0.7 }}>({tb.badge})</span>
                )}
              </button>
            ))}
          </div>

          {/* ─── CONTENT ─── */}
          {tab === 'market' && (
            <>
              <SearchBar value={search} onChange={setSearch} />
              {loading ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: theme.textDim, fontSize: 14 }}>
                  <div style={{ marginBottom: 8, fontSize: 20, animation: 'spin 1s linear infinite' }}>◌</div>
                  Cargando datos del mercado...
                </div>
              ) : error ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: theme.red, fontSize: 13 }}>
                  Error: {error}
                  <div style={{ marginTop: 8 }}>
                    <button
                      onClick={refresh}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 8,
                        border: `1px solid ${theme.accent}`,
                        background: theme.accent + '15',
                        color: theme.accent,
                        cursor: 'pointer',
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: 'inherit',
                      }}
                    >
                      Reintentar
                    </button>
                  </div>
                </div>
              ) : (
                displayed.map((c) => (
                  <CoinCard
                    key={c.id}
                    coin={c}
                    isFavorite={favorites.includes(c.id)}
                    onToggleFavorite={toggleFav}
                  />
                ))
              )}
            </>
          )}

          {tab === 'favorites' && (
            <>
              {favCoins.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: theme.textDim, fontSize: 13 }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>☆</div>
                  Sin favoritos aún.<br />
                  Pulsa ★ en una crypto para añadirla aquí.
                </div>
              ) : (
                favCoins.map((c) => (
                  <CoinCard
                    key={c.id}
                    coin={c}
                    isFavorite={true}
                    onToggleFavorite={toggleFav}
                  />
                ))
              )}
            </>
          )}

          {tab === 'portfolio' && (
            <Portfolio
              coins={coins}
              enriched={enriched}
              totalValue={totalValue}
              totalCost={totalCost}
              totalRoi={totalRoi}
              onAdd={addEntry}
              onRemove={removeEntry}
            />
          )}

          {/* ─── STATUS BAR ─── */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '6px 0',
              fontSize: 10,
              color: theme.textDim,
              borderTop: `1px solid ${theme.border}`,
              marginTop: 8,
            }}
          >
            <span>CoinGecko API · Top 50</span>
            <span>
              {lastUpdate
                ? `Actualizado: ${lastUpdate.toLocaleTimeString('es-ES')} · Auto-refresh 90s`
                : 'Cargando...'}
            </span>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
}
