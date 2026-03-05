"use client";

import { useState, useEffect } from "react";

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function ThermalView() {
    const [zones, setZones] = useState([]);

    useEffect(() => {
        setZones([
            { id: 1, name: "Core Chamber", temp: 3420, max: 5000, status: "nominal" },
            { id: 2, name: "Plasma Channel", temp: 2880, max: 4000, status: "nominal" },
            { id: 3, name: "Cooling Ring A", temp: 480, max: 800, status: "nominal" },
            { id: 4, name: "Cooling Ring B", temp: 520, max: 800, status: "warning" },
            { id: 5, name: "Exhaust Port", temp: 210, max: 500, status: "nominal" },
            { id: 6, name: "Outer Shell", temp: 85, max: 200, status: "nominal" },
        ]);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setZones((prev) =>
                prev.map((z) => {
                    const newTemp = Math.max(50, Math.min(z.max, z.temp + rand(-40, 40)));
                    const ratio = newTemp / z.max;
                    return {
                        ...z,
                        temp: newTemp,
                        status: ratio > 0.85 ? "critical" : ratio > 0.7 ? "warning" : "nominal",
                    };
                })
            );
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    const getTempColor = (temp, max) => {
        const ratio = temp / max;
        if (ratio > 0.85) return "var(--danger-red)";
        if (ratio > 0.7) return "var(--warning-amber)";
        if (ratio > 0.5) return "var(--power-gold)";
        return "var(--energy-cyan)";
    };

    return (
        <>
            <div className="panel-header">
                <h3>Thermal Control System</h3>
                <span className="header-badge">6 zones monitored</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {zones.map((zone) => {
                    const ratio = (zone.temp / zone.max) * 100;
                    const color = getTempColor(zone.temp, zone.max);
                    return (
                        <div
                            key={zone.id}
                            style={{
                                padding: 16,
                                background: "var(--bg-glass)",
                                border: "1px solid var(--border-reactor)",
                                borderRadius: "var(--r-md)",
                                transition: "border-color 0.3s ease",
                                borderLeftWidth: 3,
                                borderLeftColor: color,
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{zone.name}</div>
                                    <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
                                        MAX: {zone.max}°C
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <span style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: 22,
                                        fontWeight: 800,
                                        color: color,
                                        textShadow: `0 0 10px ${color}40`,
                                    }}>
                                        {zone.temp}°C
                                    </span>
                                    <span className={`status-badge ${zone.status === "nominal" ? "online" : zone.status === "warning" ? "maintenance" : "offline"}`}>
                                        <span className="s-dot" />
                                        {zone.status}
                                    </span>
                                </div>
                            </div>
                            <div style={{ width: "100%", height: 5, borderRadius: 3, background: "rgba(255,255,255,0.05)", overflow: "hidden" }}>
                                <div
                                    style={{
                                        width: `${Math.min(100, ratio)}%`,
                                        height: "100%",
                                        borderRadius: 3,
                                        background: `linear-gradient(90deg, var(--energy-cyan), ${color})`,
                                        transition: "width 0.5s ease",
                                        boxShadow: `0 0 6px ${color}40`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
