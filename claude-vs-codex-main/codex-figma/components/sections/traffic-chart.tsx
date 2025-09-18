import { Card, CardContent, CardHeader } from "@/components/ui/card";

export type SeriesPoint = { x: number; y: number };

export function TrafficChart({
  title,
  subtitle,
  series,
  maxY,
}: {
  title: string;
  subtitle?: string;
  series: SeriesPoint[];
  maxY: number;
}) {
  const width = 640;
  const height = 220;
  const pad = 24;

  const points = series
    .map((p) => {
      const px = pad + (p.x / Math.max(1, series[series.length - 1]?.x ?? 1)) * (width - pad * 2);
      const py = height - pad - (p.y / Math.max(1, maxY)) * (height - pad * 2);
      return `${px},${py}`;
    })
    .join(" ");

  const areaPoints = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`;

  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />
      <CardContent>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-brand-400)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--color-brand-400)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={width} height={height} fill="transparent" />
          <polyline
            points={points}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <polygon points={areaPoints} fill="url(#g1)" />
        </svg>
      </CardContent>
    </Card>
  );
}

