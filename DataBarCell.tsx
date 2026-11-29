import React from 'react';
import { formatCurrency } from '../utils/io';

interface DataBarCellProps {
  value: number;
  maxValue: number;
  isAnomaly?: boolean;
  formatted?: string;
}

export const DataBarCell: React.FC<DataBarCellProps> = ({
  value,
  maxValue,
  isAnomaly = false,
  formatted,
}) => {
  const ratio = maxValue > 0 ? Math.min(100, Math.max(0, (Math.abs(value) / maxValue) * 100)) : 0;

  return (
    <div className="min-w-[84px]">
      <div
        className={`text-right tabular-nums ${isAnomaly ? 'anomaly-text' : ''}`}
        style={{ color: isAnomaly ? 'var(--danger)' : 'var(--brand)' }}
      >
        {formatted ?? formatCurrency(value)}
      </div>
      <div className="data-bar-track" aria-hidden="true">
        <div
          className="data-bar-fill"
          style={{
            width: `${ratio}%`,
            backgroundColor: isAnomaly ? 'var(--danger)' : 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
};
