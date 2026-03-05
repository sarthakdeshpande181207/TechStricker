"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import ArcReactorVisual from "./components/ArcReactorVisual";
import EnergyChart from "./components/EnergyChart";
import ActivityFeed from "./components/ActivityFeed";
import DataForm from "./components/DataForm";
import NodeTable from "./components/NodeTable";
import PowerGridView from "./components/PowerGridView";
import ThermalView from "./components/ThermalView";
import ContainmentView from "./components/ContainmentView";
import AnalyticsView from "./components/AnalyticsView";
import ConfigView from "./components/ConfigView";

/* ─── Utility helpers ─── */
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function fmtTime(d) {
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

const LOG_TEMPLATES = [
  { type: "info", msg: "<strong>Sector {S}</strong> plasma flow stabilized at {V}%" },
  { type: "success", msg: "<strong>Core sync</strong> completed — latency {V}ms" },
  { type: "info", msg: "Thermal regulator adjusted to <strong>{V}°C</strong>" },
  { type: "warning", msg: "Containment field fluctuation in <strong>Ring {S}</strong>" },
  { type: "success", msg: "<strong>Node {N}</strong> handshake verified" },
  { type: "info", msg: "Energy redistribution: <strong>+{V} GJ</strong> to grid" },
  { type: "danger", msg: "Micro-breach detected in <strong>Sector {S}</strong> — auto-sealed" },
  { type: "info", msg: "Capacitor bank <strong>#{S}</strong> fully charged" },
  { type: "success", msg: "Arc ignition sequence <strong>#{V}</strong> optimal" },
  { type: "warning", msg: "Palladium core degradation: <strong>{V}%</strong> — within limits" },
];

const CHART_LABELS = ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];

function genChartData() {
  return CHART_LABELS.map((label) => ({
    label,
    value: rand(40, 100),
  }));
}

function genLog() {
  const tpl = LOG_TEMPLATES[rand(0, LOG_TEMPLATES.length - 1)];
  return {
    id: Date.now() + Math.random(),
    type: tpl.type,
    message: tpl.msg
      .replace("{S}", String(rand(1, 8)))
      .replace("{V}", String(rand(10, 99)))
      .replace("{N}", `RN-${rand(100, 999)}`),
    time: fmtTime(new Date()),
  };
}

/* ─── Page Title Map ─── */
const PAGE_TITLES = {
  dashboard: { title: "Arc Reactor Energy Panel", subtitle: "S.H.I.E.L.D. Reactor Monitoring System — All systems nominal" },
  "power-grid": { title: "Power Distribution Grid", subtitle: "Monitoring energy distribution across all grid sectors" },
  thermal: { title: "Thermal Control System", subtitle: "Real-time thermal zone monitoring and management" },
  containment: { title: "Containment Field Status", subtitle: "Magnetic field integrity and plasma barrier monitoring" },
  nodes: { title: "Reactor Node Management", subtitle: "Register, monitor, and manage distributed reactor nodes" },
  analytics: { title: "System Analytics", subtitle: "Performance metrics and operational insights — Last 24 hours" },
  config: { title: "System Configuration", subtitle: "Safety controls, parameters, and system preferences" },
};

/* ─── Toast Component ─── */
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.type === "success" ? "✓" : "⚠"} {t.text}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════
   MAIN DASHBOARD PAGE
   ═══════════════════════════════════════ */
export default function DashboardPage() {
  /* ─ Navigation ─ */
  const [activeView, setActiveView] = useState("dashboard");

  /* ─ Reactor Stats ─ */
  const [powerOutput, setPowerOutput] = useState(87);
  const [efficiency, setEfficiency] = useState(94.2);
  const [coreTemp, setCoreTemp] = useState(3420);
  const [containment, setContainment] = useState(99.8);

  /* ─ Chart ─ */
  const [chartData, setChartData] = useState([]);

  /* ─ Logs ─ */
  const [logs, setLogs] = useState([]);

  /* ─ Nodes ─ */
  const [nodes, setNodes] = useState([
    { id: 1, name: "Reactor-Prime", ip: "10.0.0.1", port: 7001, status: "online" },
    { id: 2, name: "Backup-Alpha", ip: "10.0.0.2", port: 7002, status: "online" },
    { id: 3, name: "Test-Node-X", ip: "10.0.1.50", port: 9090, status: "maintenance" },
  ]);

  /* ─ Toast ─ */
  const [toasts, setToasts] = useState([]);

  /* ─ Clock ─ */
  const [clock, setClock] = useState("");

  /* ─ Mounted flag to prevent hydration mismatch ─ */
  const [mounted, setMounted] = useState(false);

  const nextId = useRef(4);

  const showToast = useCallback((text, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  /* ── Initialize random data on client only (fixes hydration) ── */
  useEffect(() => {
    setMounted(true);
    setClock(fmtTime(new Date()));
    setChartData(genChartData());
    const initialLogs = [];
    for (let i = 0; i < 6; i++) initialLogs.push(genLog());
    setLogs(initialLogs);
  }, []);

  /* ── Real-time updates ── */
  useEffect(() => {
    if (!mounted) return;

    const clockInterval = setInterval(() => {
      setClock(fmtTime(new Date()));
    }, 1000);

    const statsInterval = setInterval(() => {
      setPowerOutput((prev) => clamp(prev + rand(-3, 4), 72, 99));
      setEfficiency((prev) => clamp(+(prev + (Math.random() * 1.4 - 0.7)).toFixed(1), 88, 99.9));
      setCoreTemp((prev) => clamp(prev + rand(-50, 60), 2800, 4200));
      setContainment((prev) => clamp(+(prev + (Math.random() * 0.4 - 0.2)).toFixed(1), 97, 100));
    }, 3000);

    const logInterval = setInterval(() => {
      setLogs((prev) => [genLog(), ...prev].slice(0, 30));
    }, 4000);

    const chartInterval = setInterval(() => {
      setChartData(genChartData());
    }, 8000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(statsInterval);
      clearInterval(logInterval);
      clearInterval(chartInterval);
    };
  }, [mounted]);

  /* ── Node handlers ── */
  const handleAddNode = useCallback(
    (data) => {
      const node = { ...data, id: nextId.current++ };
      setNodes((prev) => [...prev, node]);
      showToast(`Node "${data.name}" registered successfully`);
      setLogs((prev) =>
        [
          {
            id: Date.now(),
            type: "success",
            message: `<strong>${data.name}</strong> registered at ${data.ip}:${data.port}`,
            time: fmtTime(new Date()),
          },
          ...prev,
        ].slice(0, 30)
      );
    },
    [showToast]
  );

  const handleDeleteNode = useCallback(
    (id) => {
      const node = nodes.find((n) => n.id === id);
      setNodes((prev) => prev.filter((n) => n.id !== id));
      if (node) {
        showToast(`Node "${node.name}" removed`, "error");
        setLogs((prev) =>
          [
            {
              id: Date.now(),
              type: "warning",
              message: `<strong>${node.name}</strong> decommissioned`,
              time: fmtTime(new Date()),
            },
            ...prev,
          ].slice(0, 30)
        );
      }
    },
    [nodes, showToast]
  );

  /* ── Trend strings ── */
  const powerTrend = powerOutput >= 85 ? "+3.2%" : "-1.8%";
  const powerDir = powerOutput >= 85 ? "up" : "down";

  const pageInfo = PAGE_TITLES[activeView] || PAGE_TITLES.dashboard;

  /* ── Render main content based on active view ── */
  const renderContent = () => {
    switch (activeView) {
      case "power-grid":
        return (
          <section className="glass-panel">
            <PowerGridView />
          </section>
        );
      case "thermal":
        return (
          <section className="glass-panel">
            <ThermalView />
          </section>
        );
      case "containment":
        return (
          <section className="glass-panel">
            <ContainmentView />
          </section>
        );
      case "nodes":
        return (
          <section className="glass-panel">
            <div className="panel-header">
              <h3>Register Reactor Node</h3>
              <span className="header-badge">{nodes.length} nodes active</span>
            </div>
            <DataForm onSubmit={handleAddNode} />
            <div style={{ marginTop: 18 }}>
              <NodeTable nodes={nodes} onDelete={handleDeleteNode} />
            </div>
          </section>
        );
      case "analytics":
        return (
          <section className="glass-panel">
            <AnalyticsView />
          </section>
        );
      case "config":
        return (
          <section className="glass-panel">
            <ConfigView />
          </section>
        );
      default:
        // Dashboard view
        return (
          <>
            {/* Stat Cards */}
            <section className="stats-grid">
              <StatCard label="Power Output" value={`${powerOutput}`} unit="%" icon="⚡" trend={powerTrend} trendDir={powerDir} colorClass="reactor-blue" />
              <StatCard label="Efficiency" value={`${efficiency}`} unit="%" icon="⚙️" trend="+0.8%" trendDir="up" colorClass="plasma-purple" />
              <StatCard label="Core Temp" value={`${coreTemp}`} unit="°C" icon="🌡️" trend={coreTemp > 3800 ? "+120°" : "-45°"} trendDir={coreTemp > 3800 ? "up" : "down"} colorClass="energy-cyan" />
              <StatCard label="Containment" value={`${containment}`} unit="%" icon="🛡️" trend="+0.1%" trendDir="up" colorClass="power-gold" />
            </section>

            {/* Middle Row */}
            <section className="content-grid">
              <div className="glass-panel">
                <div className="panel-header">
                  <h3>Energy Output (24h)</h3>
                  <span className="header-badge">GJ / cycle</span>
                </div>
                <EnergyChart data={chartData} />
              </div>

              <div className="glass-panel">
                <div className="panel-header">
                  <h3>Reactor Core</h3>
                  <span className="header-badge">MK-III</span>
                </div>
                <ArcReactorVisual powerOutput={powerOutput} />
              </div>
            </section>

            {/* Bottom Row */}
            <section className="bottom-grid">
              <div className="glass-panel">
                <div className="panel-header">
                  <h3>Register Reactor Node</h3>
                  <span className="header-badge">{nodes.length} nodes active</span>
                </div>
                <DataForm onSubmit={handleAddNode} />
                <div style={{ marginTop: 18 }}>
                  <NodeTable nodes={nodes} onDelete={handleDeleteNode} />
                </div>
              </div>

              <div className="glass-panel">
                <div className="panel-header">
                  <h3>System Log</h3>
                  <div className="live-badge" style={{ fontSize: 9 }}>
                    <span className="pulse-dot" />
                    Streaming
                  </div>
                </div>
                <ActivityFeed logs={logs} />
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      <div className="dashboard-wrapper">
        <Sidebar activeView={activeView} onNavigate={setActiveView} />

        <main className="main-content">
          {/* Top Bar */}
          <header className="top-bar">
            <div className="page-title">
              <h2>{pageInfo.title}</h2>
              <div className="subtitle">{pageInfo.subtitle}</div>
            </div>
            <div className="controls">
              <div className="live-badge">
                <span className="pulse-dot" />
                Live
              </div>
              <div className="clock-display">{clock || "--:--:--"}</div>
            </div>
          </header>

          {/* Dynamic Content */}
          {renderContent()}
        </main>
      </div>
    </>
  );
}
