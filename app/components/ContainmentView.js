"use client";

import { useState, useEffect } from "react";

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function ContainmentView() {
    const [fields, setFields] = useState([]);
    const [overallIntegrity, setOverallIntegrity] = useState(0);

    useEffect(() => {
        const initial = [
            { id: 1, name: "Magnetic Field Alpha", strength: 94.2, frequency: 12400, status: "stable" },
            { id: 2, name: "Magnetic Field Beta", strength: 91.8, frequency: 12380, status: "stable" },
            { id: 3, name: "Plasma Barrier", strength: 97.5, frequency: 8200, status: "stable" },
            { id: 4, name: "Neutron Shield", strength: 88.3, frequency: 6100, status: "fluctuating" },
            { id: 5, name: "Gamma Deflector", strength: 95.1, frequency: 15200, status: "stable" },
        ];
        setFields(initial);
        setOverallIntegrity(93.4);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setFields((prev) =>
                prev.map((f) => {
                    const newStrength = Math.min(100, Math.max(75, +(f.strength + (Math.random() * 2 - 1)).toFixed(1)));
                    const newFreq = Math.max(5000, Math.min(16000, f.frequency + rand(-100, 100)));
                    return {
                        ...f,
                        strength: newStrength,
                        frequency: newFreq,
                        status: newStrength < 85 ? "fluctuating" : "stable",
                    };
                })
            );
            setOverallIntegrity((prev) => Math.min(100, Math.max(85, +(prev + (Math.random() * 0.6 - 0.3)).toFixed(1))));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="panel-header">
                <h3>Containment Field Status</h3>
                <span className="header-badge">Integrity: {overallIntegrity}%</span>
            </div>

            {/* Containment ring visual */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                <svg width="180" height="180" viewBox="0 0 180 180" className="reactor-svg">
                    {/* Outer containment rings */}
                    {[80, 68, 56].map((r, i) => (
                        <circle
                            key={i}
                            cx="90" cy="90" r={r}
                            fill="none"
                            stroke={overallIntegrity > 90 ? "var(--reactor-core)" : "var(--warning-amber)"}
                            strokeWidth={1.5}
                            strokeDasharray={i === 1 ? "8 4" : "none"}
                            opacity={0.3 + i * 0.15}
                            style={{ transformOrigin: "90px 90px", animation: `spin-ring ${6 + i * 2}s linear infinite ${i % 2 ? "reverse" : ""}` }}
                        />
                    ))}
                    <circle cx="90" cy="90" r="14" fill="var(--reactor-glow)" opacity="0.8" className="reactor-core-glow" />
                    <text x="90" y="93" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-display)" fontWeight="800">
                        {overallIntegrity}%
                    </text>
                    <text x="90" y="130" textAnchor="middle" fill="var(--text-muted)" fontSize="7" fontFamily="var(--font-mono)" letterSpacing="1.5">
                        CONTAINMENT
                    </text>
                </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {fields.map((field) => (
                    <div
                        key={field.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "12px 14px",
                            background: "var(--bg-glass)",
                            border: "1px solid var(--border-reactor)",
                            borderRadius: "var(--r-md)",
                            gap: 12,
                        }}
                    >
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{field.name}</div>
                            <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
                                {field.frequency.toLocaleString()} Hz
                            </div>
                        </div>
                        <div style={{
                            fontFamily: "var(--font-display)",
                            fontSize: 18,
                            fontWeight: 700,
                            color: field.strength > 90 ? "var(--success-green)" : field.strength > 85 ? "var(--warning-amber)" : "var(--danger-red)",
                        }}>
                            {field.strength}%
                        </div>
                        <span className={`status-badge ${field.status === "stable" ? "online" : "maintenance"}`}>
                            <span className="s-dot" />
                            {field.status}
                        </span>
                    </div>
                ))}
            </div>
        </>
    );
}
