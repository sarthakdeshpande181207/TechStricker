"use client";

import { useEffect, useState } from "react";

export default function ArcReactorVisual({ powerOutput }) {
    const [coreR, setCoreR] = useState(18);

    useEffect(() => {
        const intensity = Math.min(22, 14 + (powerOutput / 100) * 8);
        setCoreR(intensity);
    }, [powerOutput]);

    return (
        <div className="reactor-visual-container">
            <svg
                width="220"
                height="220"
                viewBox="0 0 220 220"
                className="reactor-svg"
            >
                {/* Outer ring */}
                <circle cx="110" cy="110" r="100" className="reactor-ring" />

                {/* Spinning dashed rings */}
                <g style={{ transformOrigin: "110px 110px" }}>
                    <circle cx="110" cy="110" r="90" className="reactor-ring-active" />
                </g>
                <g style={{ transformOrigin: "110px 110px" }}>
                    <circle cx="110" cy="110" r="78" className="reactor-ring-active-reverse" />
                </g>

                {/* Static middle ring */}
                <circle cx="110" cy="110" r="65" className="reactor-ring" />

                {/* Energy segments (6 segments around the core) */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 110 + Math.cos(rad) * 30;
                    const y1 = 110 + Math.sin(rad) * 30;
                    const x2 = 110 + Math.cos(rad) * 58;
                    const y2 = 110 + Math.sin(rad) * 58;
                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            className="reactor-segment"
                        />
                    );
                })}

                {/* Core glow */}
                <circle
                    cx="110"
                    cy="110"
                    r={coreR + 6}
                    fill="rgba(0, 212, 255, 0.08)"
                />
                <circle
                    cx="110"
                    cy="110"
                    r={coreR + 3}
                    fill="rgba(0, 212, 255, 0.15)"
                />
                <circle
                    cx="110"
                    cy="110"
                    r={coreR}
                    className="reactor-core-glow"
                />

                {/* Center text */}
                <text x="110" y="106" className="reactor-value-label">
                    {powerOutput}%
                </text>
                <text x="110" y="122" className="reactor-status-label">
                    POWER OUTPUT
                </text>

                {/* Corner labels */}
                <text x="110" y="18" className="reactor-label">N</text>
                <text x="200" y="114" className="reactor-label">E</text>
                <text x="110" y="210" className="reactor-label">S</text>
                <text x="20" y="114" className="reactor-label">W</text>
            </svg>
        </div>
    );
}
