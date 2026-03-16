import { useState } from 'react';
import { useAppContext } from '../types/theme';
import { formatPrice, formatPercent } from '../utils/formatting';
import type { CoinMarket, PortfolioEntry, PortfolioWithLive } from '../types/crypto';

interface PortfolioProps {
  coins: CoinMarket[];
  enriched: PortfolioWithLive[];
  totalValue: number;
  totalCost: number;
  totalRoi: number;
  onAdd: (entry: PortfolioEntry) => void;
  onRemove: (id: string) => void;
}

export function Portfolio({ coins, enriched, totalValue, totalCost, totalRoi, onAdd, onRemove }: PortfolioProps) {
  const { theme: t, currency } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ id: '', amount: '', buyPrice: '' });

  const handleAdd = () => {
    if (!form.id || !form.amount) return;
    const coin = coins.find((c) => c.id === form.id);
    if (!coin) return;
    onAdd({
      id: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: coin.image,
      amount: parseFloat(form.amount),
      buyPrice: form.buyPrice ? parseFloat(form.buyPrice) : coin.current_price,
    });
    setForm({ id: '', amount: '', buyPrice: '' });
    setShowForm(false);
  };

  const pnl = totalValue - totalCost;

  return (
    <>
      {/* Summary Card */}
      <div
        style={{
          background: `linear-gradient(135deg, ${t.card}, ${t.surface})`,
          borderRadius: 14,
          border: `1px solid ${t.border}`,
          padding: '18px 20px',
          marginBottom: 14,
          boxShadow: t.glow,
        }}
      >
        <div style={{ color: t.textDim, fontSize: 11, marginBottom: 4, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
          Valor de Cartera
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
          {formatPrice(totalValue, currency)}
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 8, flexWrap: 'wrap' }}>
          <div>
            <span style={{ color: t.textDim, fontSize: 10 }}>Invertido </span>
            <span style={{ fontWeight: 700, fontSize: 13 }}>{formatPrice(totalCost, currency)}</span>
          </div>
          <div>
            <span style={{ color: t.textDim, fontSize: 10 }}>ROI </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: totalRoi >= 0 ? t.green : t.red }}>
              {formatPercent(totalRoi)}
            </span>
          </div>
          <div>
            <span style={{ color: t.textDim, fontSize: 10 }}>P/L </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: pnl >= 0 ? t.green : t.red }}>
              {formatPrice(pnl, currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Add Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: '8px 16px',
            borderRadius: 8,
            border: `1px solid ${t.accent}`,
            background: t.accent + '15',
            color: t.accent,
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 700,
            fontFamily: 'inherit',
          }}
        >
          {showForm ? '✕ Cancelar' : '+ Añadir Coin'}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div
          style={{
            background: t.card,
            borderRadius: 12,
            border: `1px solid ${t.border}`,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 10, color: t.accent }}>
            Nueva Posición
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <select
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
              style={{
                flex: 1,
                minWidth: 140,
                padding: '8px 12px',
                borderRadius: 8,
                border: `1px solid ${t.border}`,
                background: t.inputBg,
                color: t.text,
                fontSize: 12,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            >
              <option value="">Seleccionar crypto...</option>
              {coins.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.symbol.toUpperCase()}) — {formatPrice(c.current_price, currency)}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <input
              type="number"
              placeholder="Cantidad (ej: 0.5)"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              style={{
                flex: 1,
                minWidth: 100,
                padding: '8px 12px',
                borderRadius: 8,
                border: `1px solid ${t.border}`,
                background: t.inputBg,
                color: t.text,
                fontSize: 12,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
            <input
              type="number"
              placeholder="Precio compra — opcional"
              value={form.buyPrice}
              onChange={(e) => setForm({ ...form, buyPrice: e.target.value })}
              style={{
                flex: 1,
                minWidth: 100,
                padding: '8px 12px',
                borderRadius: 8,
                border: `1px solid ${t.border}`,
                background: t.inputBg,
                color: t.text,
                fontSize: 12,
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button
              onClick={() => setShowForm(false)}
              style={{
                padding: '7px 18px',
                borderRadius: 8,
                border: `1px solid ${t.border}`,
                background: 'transparent',
                color: t.textDim,
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 700,
                fontFamily: 'inherit',
              }}
            >
              Cancelar
            </button>
            <button
              onClick={handleAdd}
              disabled={!form.id || !form.amount}
              style={{
                padding: '7px 18px',
                borderRadius: 8,
                border: 'none',
                background: !form.id || !form.amount ? t.border : t.accent,
                color: '#fff',
                cursor: !form.id || !form.amount ? 'not-allowed' : 'pointer',
                fontSize: 12,
                fontWeight: 700,
                fontFamily: 'inherit',
              }}
            >
              Añadir
            </button>
          </div>
        </div>
      )}

      {/* Portfolio Items */}
      {enriched.length === 0 && !showForm ? (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: t.textDim, fontSize: 13 }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>📊</div>
          Tu cartera está vacía.<br />
          Añade tus primeras posiciones para trackear su valor.
        </div>
      ) : (
        enriched.map((p) => {
          const pct = totalValue > 0 ? (p.value / totalValue) * 100 : 0;
          return (
            <div
              key={p.id}
              style={{
                background: t.card,
                borderRadius: 12,
                border: `1px solid ${t.border}`,
                padding: '12px 14px',
                marginBottom: 6,
                boxShadow: t.glow,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {p.image && (
                  <img src={p.image} alt={p.name} style={{ width: 28, height: 28, borderRadius: 6 }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>
                    {p.name}{' '}
                    <span style={{ color: t.textDim, fontSize: 11 }}>{p.symbol.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: 11, color: t.textDim }}>
                    {p.amount} {p.symbol.toUpperCase()} · Compra: {formatPrice(p.buyPrice, currency)}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{formatPrice(p.value, currency)}</div>
                  <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: p.roi >= 0 ? t.green : t.red }}>
                      {formatPercent(p.roi)}
                    </span>
                    <span style={{ fontSize: 11, color: t.accent }}>{pct.toFixed(1)}%</span>
                  </div>
                </div>
                <button
                  onClick={() => onRemove(p.id)}
                  title="Eliminar"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: t.red,
                    cursor: 'pointer',
                    fontSize: 14,
                    padding: 4,
                    fontFamily: 'inherit',
                  }}
                >
                  ✕
                </button>
              </div>
              {/* Allocation bar */}
              <div
                style={{
                  height: 4,
                  borderRadius: 2,
                  background: t.surface,
                  marginTop: 8,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(pct, 100)}%`,
                    borderRadius: 2,
                    background: `linear-gradient(90deg, ${t.accent}, ${t.green})`,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          );
        })
      )}
    </>
  );
}
