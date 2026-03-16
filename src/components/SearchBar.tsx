import { useAppContext } from '../types/theme';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const { theme: t } = useAppContext();

  return (
    <div style={{ position: 'relative', marginBottom: 12 }}>
      <span
        style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          color: t.textDim,
          fontSize: 14,
          pointerEvents: 'none',
        }}
      >
        🔍
      </span>
      <input
        type="text"
        placeholder="Buscar cripto... (Bitcoin, ETH, SOL...)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => (e.target.style.borderColor = t.accent)}
        onBlur={(e) => (e.target.style.borderColor = t.border)}
        style={{
          width: '100%',
          padding: '10px 14px 10px 36px',
          borderRadius: 10,
          border: `1px solid ${t.border}`,
          background: t.inputBg,
          color: t.text,
          fontSize: 13,
          fontFamily: 'inherit',
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border 0.2s',
        }}
      />
    </div>
  );
}
