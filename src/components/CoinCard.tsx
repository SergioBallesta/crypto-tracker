import { useAppContext } from '../types/theme';
import { Sparkline } from './Sparkline';
import { formatPrice, formatPercent, downsampleArray } from '../utils/formatting';
import type { CoinMarket } from '../types/crypto';

interface CoinCardProps {
  coin: CoinMarket;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function CoinCard({ coin, isFavorite, onToggleFavorite }: CoinCardProps) {
  const { theme: t, currency } = useAppContext();
  const positive = (coin.price_change_percentage_24h ?? 0) >= 0;
  const sparkData = downsampleArray(coin.sparkline_in_7d?.price ?? []);

  return (
    <div
      style={{
        background: t.card,
        borderRadius: 12,
        border: `1px solid ${t.border}`,
        padding: '10px 14px',
        marginBottom: 6,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        transition: 'background 0.15s',
        boxShadow: t.glow,
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = t.cardHover)}
      onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = t.card)}
    >
      <img
        src={coin.image}
        alt={coin.name}
        style={{ width: 32, height: 32, borderRadius: 8 }}
        loading="lazy"
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 1 }}>
          {coin.name}
          <span style={{ color: t.textDim, fontSize: 11, marginLeft: 6, textTransform: 'uppercase' }}>
            {coin.symbol}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
          <span style={{ fontSize: 10, color: t.textDim }}>
            MCap {formatPrice(coin.market_cap, currency, true)}
          </span>
          <span style={{ fontSize: 10, color: t.textDim }}>
            Vol {formatPrice(coin.total_volume, currency, true)}
          </span>
        </div>
      </div>

      <Sparkline data={sparkData} positive={positive} />

      <div style={{ textAlign: 'right', marginRight: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>
          {formatPrice(coin.current_price, currency)}
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: positive ? t.green : t.red,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {formatPercent(coin.price_change_percentage_24h)}
        </div>
      </div>

      <button
        onClick={() => onToggleFavorite(coin.id)}
        title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
        style={{
          width: 28,
          height: 28,
          borderRadius: 6,
          border: 'none',
          background: 'transparent',
          color: isFavorite ? '#fbbf24' : t.textDim,
          cursor: 'pointer',
          fontSize: 16,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'inherit',
        }}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}
