"use client";

import { useState, useEffect } from "react";

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function PowerGridView() {
    const [gridNodes, setGridNodes] = useState([]);
    const [totalLoad, setTotalLoad] = useState(0);

    useEffect(() => {
        const initial = [
            { id: 1, name: "Grid Sector A1", capacity: 2400, load: 0, status: "active" },
            { id: 2, name: "Grid Sector A2", capacity: 1800, load: 0, status: "active" },
            { id: 3, name: "Grid Sector B1", capacity: 3200, load: 0, status: "active" },
            { id: 4, name: "Grid Sector B2", capacity: 2000, load: 0, status: "standby" },
            { id: 5, name: "Grid Sector C1", capacity: 2800, load: 0, status: "active" },
            { id: 6, name: "Grid Sector C2", capacity: 1500, load: 0, status: "overloaded" },
        ];
        initial.forEach((n) => {
            n.load = rand(30, 100);
        });
        setGridNodes(initial);
        setTotalLoad(rand(6500, 9800));
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setGridNodes((prev) =>
                prev.map((n) => ({
                    ...n,
                    load: Math.min(100, Math.max(10, n.load + rand(-8, 8))),
                }))
            );
            setTotalLoad((prev) => Math.min(12000, Math.max(5000, prev + rand(-300, 400))));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const getLoadColor = (load) => {
        if (load > 85) return "var(--danger-red)";
        if (load > 60) return "var(--warning-amber)";
        return "var(--success-green)";
    };

    return (
        <>
            <div className="panel-header">
                <h3>Power Distribution Grid</h3>
                <span className="header-badge">{totalLoad.toLocaleString()} MW Total</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
                {gridNodes.map((node) => (
                    <div key={node.id} className="stat-card reactor-blue" style={{ padding: 16 }}>
                        <div className="card-top" style={{ marginBottom: 10 }}>
                            <span className="label">{node.name}</span>
                            <span className={`status-badge ${node.status === "active" ? "online" : node.status === "overloaded" ? "offline" : "maintenance"}`}>
                                <span className="s-dot" />
                                {node.status}
                            </span>
                        </div>
                        <div style={{ marginBottom: 8 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginBottom: 4, fontFamily: "var(--font-mono)" }}>
                                <span>Load</span>
                                <span style={{ color: getLoadColor(node.load) }}>{node.load}%</span>
                            </div>
                            <div style={{ width: "100%", height: 6, borderRadius: 3, background: "var(--bg-glass)", overflow: "hidden" }}>
                                <div
                                    style={{
                                        width: `${node.load}%`,
                                        height: "100%",
                                        borderRadius: 3,
                                        background: getLoadColor(node.load),
                                        transition: "width 0.5s ease, background 0.5s ease",
                                        boxShadow: `0 0 8px ${getLoadColor(node.load)}40`,
                                    }}
                                />
                            </div>
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                            Capacity: {node.capacity} MW
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ padding: 16, background: "var(--bg-glass)", border: "1px solid var(--border-reactor)", borderRadius: "var(--r-md)", fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                ℹ️ Power is distributed across 6 grid sectors. Sectors with load {">"} 85% trigger automatic load balancing. Click a sector to view detailed metrics.
            </div>
        </>
    );
}
