import React from 'react';
import { TRAIT_META } from '../data/personalityData';
import { TraitKey, TraitScores } from '../types';
import { toFaNum } from '../utils/persian';

interface RadarChartProps {
  primaryScores: TraitScores;
  comparisonScores?: TraitScores | null;
  primaryLabel?: string;
  comparisonLabel?: string;
  size?: number;
}

const TRAIT_ORDER: TraitKey[] = [
  'empathy',
  'assertiveness',
  'composure',
  'collaboration',
  'adaptability',
];

export const RadarChart: React.FC<RadarChartProps> = ({
  primaryScores,
  comparisonScores,
  primaryLabel = 'وضعیت فعلی',
  comparisonLabel = 'ارزیابی اولیه',
  size = 290,
}) => {
  const center = size / 2;
  const maxRadius = size * 0.32;
  const levels = [25, 50, 75, 100];

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / TRAIT_ORDER.length - Math.PI / 2;
    const radius = (Math.max(0, Math.min(100, value)) / 100) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (scores: TraitScores) =>
    TRAIT_ORDER.map((key, idx) => {
      const pt = getPoint(idx, scores[key]);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible select-none"
        role="img"
        aria-label="نمودار رادار ابعاد شخصیت و مهارت‌های نرم"
      >
        {levels.map((lvl) => {
          const ringPoints = TRAIT_ORDER.map((_, idx) => {
            const pt = getPoint(idx, lvl);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={ringPoints}
              fill="none"
              className="stroke-slate-200 dark:stroke-slate-700"
              strokeWidth={lvl === 100 ? 1.5 : 1}
              strokeDasharray={lvl === 50 ? '3 3' : undefined}
            />
          );
        })}

        {TRAIT_ORDER.map((_, idx) => {
          const outer = getPoint(idx, 100);
          return (
            <line
              key={idx}
              x1={center}
              y1={center}
              x2={outer.x}
              y2={outer.y}
              className="stroke-slate-200 dark:stroke-slate-700"
              strokeWidth={1}
            />
          );
        })}

        {comparisonScores && (
          <polygon
            points={buildPolygonPoints(comparisonScores)}
            fill="rgba(100, 116, 139, 0.16)"
            stroke="#64748B"
            strokeWidth={1.75}
            strokeDasharray="5 3"
          />
        )}

        <polygon
          points={buildPolygonPoints(primaryScores)}
          style={{
            fill: 'color-mix(in oklab, var(--brand-600) 22%, transparent)',
            stroke: 'var(--brand-600)',
          }}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />

        {TRAIT_ORDER.map((key, idx) => {
          const pt = getPoint(idx, primaryScores[key]);
          return (
            <circle
              key={key}
              cx={pt.x}
              cy={pt.y}
              r={4.2}
              style={{ fill: 'var(--brand-600)' }}
              className="stroke-white dark:stroke-slate-900"
              strokeWidth={1.75}
            />
          );
        })}

        {TRAIT_ORDER.map((key, idx) => {
          const angle = (Math.PI * 2 * idx) / TRAIT_ORDER.length - Math.PI / 2;
          const labelRadius = maxRadius + 28;
          const lx = center + labelRadius * Math.cos(angle);
          const ly = center + labelRadius * Math.sin(angle);
          const score = primaryScores[key];

          return (
            <g key={key} transform={`translate(${lx}, ${ly})`}>
              <text
                textAnchor="middle"
                dominantBaseline="central"
                y={-6}
                className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold"
              >
                {TRAIT_META[key].shortLabel}
              </text>
              <text
                textAnchor="middle"
                dominantBaseline="central"
                y={10}
                className="fill-brand-700 dark:fill-brand-400 text-[11px] font-bold tabular-nums"
              >
                {toFaNum(score)}٪
              </text>
            </g>
          );
        })}
      </svg>

      {comparisonScores && (
        <div className="mt-2 flex items-center justify-center gap-6 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-4 rounded-sm border border-dashed border-slate-500 bg-slate-500/20" />
            <span>{comparisonLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-4 rounded-sm border-2 border-brand-600 bg-brand-600/20" />
            <span className="font-semibold text-slate-900 dark:text-slate-100">{primaryLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
};
