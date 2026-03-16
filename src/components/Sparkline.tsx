import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

interface SparklineProps {
  data: number[];
  positive: boolean;
}

export function Sparkline({ data, positive }: SparklineProps) {
  if (!data || data.length === 0) {
    return <div style={{ width: 100, height: 36, opacity: 0.3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>—</div>;
  }

  const chartData = data.map((v, i) => ({ v, i }));
  const color = positive ? '#00e676' : '#ff1744';
  const gradientId = `spark-${positive ? 'green' : 'red'}-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <div style={{ width: 100, height: 36, flexShrink: 0 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 2 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#${gradientId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
