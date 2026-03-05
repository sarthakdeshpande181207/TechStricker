"use client";

import { useEffect, useRef } from "react";

export default function EnergyChart({ data }) {
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const chartH = 150;
    const chartW = 100; // percentage
    const barCount = data.length;
    const barGap = 2;

    return (
        <div className="chart-container">
            <svg viewBox={`0 0 500 ${chartH + 30}`} preserveAspectRatio="none">
                {/* Grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac, i) => {
                    const y = chartH - frac * chartH;
                    return (
                        <g key={i}>
                            <line
                                x1="30"
                                y1={y}
                                x2="490"
                                y2={y}
                                className="chart-grid-line"
                            />
                            <text x="26" y={y + 3} className="chart-y-label">
                                {Math.round(frac * maxVal)}
                            </text>
                        </g>
                    );
                })}

                {/* Bars */}
                {data.map((d, i) => {
                    const barW = (460 - barCount * barGap) / barCount;
                    const x = 35 + i * (barW + barGap);
                    const h = (d.value / maxVal) * chartH;
                    const y = chartH - h;

                    return (
                        <g key={i}>
                            <rect
                                x={x}
                                y={y}
                                width={barW}
                                height={h}
                                className="energy-bar"
                                fill={`url(#barGrad${i % 2})`}
                                rx="3"
                            />
                            <text
                                x={x + barW / 2}
                                y={chartH + 16}
                                className="chart-x-label"
                            >
                                {d.label}
                            </text>
                        </g>
                    );
                })}

                {/* Gradients */}
                <defs>
                    <linearGradient id="barGrad0" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#0077cc" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient id="barGrad1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#06d6e0" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#0077cc" stopOpacity="0.4" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}
