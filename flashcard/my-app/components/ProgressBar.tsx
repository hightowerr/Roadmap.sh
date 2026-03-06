"use client";

import { ProgressBar as React95ProgressBar } from "react95";

interface ProgressBarProps {
  current: number;
  total: number;
  percentage: number;
}

export default function ProgressBar({ current, total, percentage }: ProgressBarProps) {
  return (
    <div className="progress-container" role="status" aria-live="polite">
      <React95ProgressBar
        value={Math.round(percentage)}
        className="progress-bar"
        aria-label={`Progress: ${Math.round(percentage)} percent`}
      />
      <div className="progress-label">Card {current} of {total}</div>
    </div>
  );
}
