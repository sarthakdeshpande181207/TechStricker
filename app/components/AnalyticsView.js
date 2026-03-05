"use client";

import { useState, useEffect } from "react";

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function AnalyticsView() {
    const [metrics, setMetrics] = useState([]);
    const [sparklines, setSparklines] = useState({});

    useEffect(() => {
        const initial = [
            { id: "uptime", label: "System Uptime", value: "99.97%", change: "+0.02%", dir: "up" },
            { id: "throughput", label: "Energy Throughput", value: "8.4 GW", change: "+0.6 GW", dir: "up" },
            { id: "cycles", label: "Fusion Cycles Today", value: "14,280", change: "+1,204", dir: "up" },
            { id: "errors", label: "Error Rate", value: "0.003%", change: "-0.001%", dir: "down" },
            { id: "efficiency", label: "Avg Efficiency", value: "94.6%", change: "+1.2%", dir: "up" },
            { id: "nodes", label: "Active Nodes", value: "12/14", change: "+2", dir: "up" },
        ];
        setMetrics(initial);

        // Generate sparkline data
        const sp = {};
        initial.forEach((m) => {
            sp[m.id] = Array.from({ length: 12 }, () => rand(20, 80));
        });
        setSparklines(sp);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setSparklines((prev) => {
                const next = { ...prev };
                Object.keys(next).forEach((key) => {
                    const arr = [...next[key]];
                    arr.shift();
                    arr.push(rand(20, 80));
                    next[key] = arr;
                });
                return next;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const renderSparkline = (data, color) => {
        if (!data || data.length === 0) return null;
        const w = 120, h = 36;
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const points = data.map((v, i) => {
            const x = (i / (data.length - 1)) * w;
            const y = h - ((v - min) / range) * (h - 4) - 2;
            return `${x},${y}`;
        });
        const pathD = `M${points.join(" L")}`;
        const areaD = `${pathD} L${w},${h} L0,${h} Z`;

        return (
            <svg width={w} height={h} style={{ display: "block" }}>
                <defs>
                    <linearGradient id={`sg-${color.replace(/[^a-z]/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={areaD} fill={`url(#sg-${color.replace(/[^a-z]/g, "")})`} />
                <path d={pathD} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        );
    };

    const colors = ["var(--reactor-core)", "var(--energy-cyan)", "var(--plasma-purple)", "var(--danger-red)", "var(--success-green)", "var(--power-gold)"];

    return (
        <>
            <div className="panel-header">
                <h3>System Analytics</h3>
                <span className="header-badge">Last 24 hours</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 20 }}>
                {metrics.map((m, i) => (
                    <div
                        key={m.id}
                        style={{
                            padding: 16,
                            background: "var(--bg-glass)",
                            border: "1px solid var(--border-reactor)",
                            borderRadius: "var(--r-md)",
                        }}
                    >
                        <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>
                            {m.label}
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                            <div>
                                <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1 }}>
                                    {m.value}
                                </div>
                                <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: m.dir === "up" ? "var(--success-green)" : "var(--danger-red)", marginTop: 4 }}>
                                    {m.dir === "up" ? "▲" : "▼"} {m.change}
                                </div>
                            </div>
                            <div>{renderSparkline(sparklines[m.id], colors[i])}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ padding: 16, background: "var(--bg-glass)", border: "1px solid var(--border-reactor)", borderRadius: "var(--r-md)" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8, fontFamily: "var(--font-display)", letterSpacing: 1, textTransform: "uppercase" }}>
                    Performance Summary
                </div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-mono)", lineHeight: 1.8 }}>
                    • All critical systems operating within <span style={{ color: "var(--success-green)" }}>nominal parameters</span><br />
                    • Energy throughput increased by <span style={{ color: "var(--reactor-core)" }}>7.4%</span> compared to previous 24h cycle<br />
                    • Zero containment breaches recorded. Fusion cycle stability at <span style={{ color: "var(--success-green)" }}>99.8%</span><br />
                    • Recommended maintenance window: <span style={{ color: "var(--warning-amber)" }}>Sector B2 cooling system</span>
                </div>
            </div>
        </>
    );
}
