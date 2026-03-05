"use client";

import { useState } from "react";

export default function ConfigView() {
    const [config, setConfig] = useState({
        autoBalance: true,
        emergencyShutdown: true,
        thermalOverride: false,
        diagnosticMode: false,
        logLevel: "info",
        refreshRate: "3",
        maxCoreTemp: "4200",
        containmentThreshold: "95",
    });
    const [saved, setSaved] = useState(false);

    const handleToggle = (key) => {
        setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
        setSaved(false);
    };

    const handleChange = (key, value) => {
        setConfig((prev) => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const Toggle = ({ label, desc, checked, onChange }) => (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--border-reactor)" }}>
            <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{label}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{desc}</div>
            </div>
            <button
                onClick={onChange}
                style={{
                    width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
                    background: checked ? "var(--reactor-core)" : "var(--bg-glass)",
                    position: "relative", transition: "background 0.2s ease",
                    boxShadow: checked ? "0 0 10px var(--reactor-pulse)" : "none",
                }}
            >
                <span style={{
                    position: "absolute", top: 3, left: checked ? 23 : 3,
                    width: 18, height: 18, borderRadius: "50%", background: "#fff",
                    transition: "left 0.2s ease",
                }} />
            </button>
        </div>
    );

    return (
        <>
            <div className="panel-header">
                <h3>System Configuration</h3>
                {saved && (
                    <span style={{ fontSize: 11, color: "var(--success-green)", fontFamily: "var(--font-mono)", display: "flex", alignItems: "center", gap: 6 }}>
                        ✓ Configuration saved
                    </span>
                )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {/* Toggles */}
                <div style={{ padding: 16, background: "var(--bg-glass)", border: "1px solid var(--border-reactor)", borderRadius: "var(--r-md)" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, fontFamily: "var(--font-display)", letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 12 }}>
                        Safety Controls
                    </div>
                    <Toggle label="Auto Load Balancing" desc="Automatically redistribute power across grid sectors" checked={config.autoBalance} onChange={() => handleToggle("autoBalance")} />
                    <Toggle label="Emergency Shutdown" desc="Enable one-click emergency reactor shutdown" checked={config.emergencyShutdown} onChange={() => handleToggle("emergencyShutdown")} />
                    <Toggle label="Thermal Override" desc="Allow manual override of thermal safety limits" checked={config.thermalOverride} onChange={() => handleToggle("thermalOverride")} />
                    <Toggle label="Diagnostic Mode" desc="Enable verbose system diagnostics in log" checked={config.diagnosticMode} onChange={() => handleToggle("diagnosticMode")} />
                </div>

                {/* Parameters */}
                <div style={{ padding: 16, background: "var(--bg-glass)", border: "1px solid var(--border-reactor)", borderRadius: "var(--r-md)" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, fontFamily: "var(--font-display)", letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 12 }}>
                        System Parameters
                    </div>

                    <div className="form-grid" style={{ gap: 12 }}>
                        <div className="form-group">
                            <label>Log Level</label>
                            <select value={config.logLevel} onChange={(e) => handleChange("logLevel", e.target.value)}>
                                <option value="debug">Debug</option>
                                <option value="info">Info</option>
                                <option value="warning">Warning</option>
                                <option value="error">Error Only</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Refresh Rate (sec)</label>
                            <input type="number" value={config.refreshRate} onChange={(e) => handleChange("refreshRate", e.target.value)} min="1" max="30" />
                        </div>
                        <div className="form-group">
                            <label>Max Core Temp (°C)</label>
                            <input type="number" value={config.maxCoreTemp} onChange={(e) => handleChange("maxCoreTemp", e.target.value)} min="3000" max="5000" />
                        </div>
                        <div className="form-group">
                            <label>Containment Threshold (%)</label>
                            <input type="number" value={config.containmentThreshold} onChange={(e) => handleChange("containmentThreshold", e.target.value)} min="80" max="100" />
                        </div>
                    </div>

                    <button className="btn-reactor" style={{ marginTop: 16, width: "100%" }} onClick={handleSave}>
                        <span>💾 Save Configuration</span>
                    </button>
                </div>
            </div>
        </>
    );
}
