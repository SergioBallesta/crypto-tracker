import { useAppContext } from '../types/theme';
import { CURRENCIES, CURRENCY_SYMBOLS, type Currency } from '../types/crypto';

interface CurrencyToggleProps {
  value: Currency;
  onChange: (c: Currency) => void;
}

export function CurrencyToggle({ value, onChange }: CurrencyToggleProps) {
  const { theme: t } = useAppContext();

  return (
    <>
      {CURRENCIES.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          style={{
            padding: '4px 10px',
            borderRadius: 6,
            border: `1px solid ${value === c ? t.accent : t.border}`,
            background: value === c ? t.accent + '18' : 'transparent',
            color: value === c ? t.accent : t.textDim,
            cursor: 'pointer',
            fontSize: 11,
            fontWeight: 600,
            fontFamily: 'inherit',
            transition: 'all 0.2s',
          }}
        >
          {CURRENCY_SYMBOLS[c]} {c.toUpperCase()}
        </button>
      ))}
    </>
  );
}
