"use client";

export default function Sidebar({ activeView, onNavigate }) {
    const navItems = [
        { key: "dashboard", label: "Dashboard", icon: "⚡", section: "Main" },
        { key: "power-grid", label: "Power Grid", icon: "🔋", section: "Main" },
        { key: "thermal", label: "Thermal Control", icon: "🌡️", section: "Main" },
        { key: "containment", label: "Containment", icon: "🛡️", section: "Main" },
        { key: "nodes", label: "Reactor Nodes", icon: "🖧", section: "Management" },
        { key: "analytics", label: "Analytics", icon: "📊", section: "Management" },
        { key: "config", label: "Configuration", icon: "⚙️", section: "Management" },
    ];

    const sections = [...new Set(navItems.map((i) => i.section))];

    return (
        <aside className="sidebar">
            {/* Brand */}
            <div className="sidebar-brand">
                <div className="reactor-icon" />
                <div>
                    <h1>Arc Reactor</h1>
                    <div className="version">v3.14.1 — JARVIS</div>
                </div>
            </div>

            {/* Navigation */}
            {sections.map((section) => (
                <div key={section}>
                    <span className="sidebar-section-label">{section}</span>
                    <ul className="sidebar-nav">
                        {navItems
                            .filter((i) => i.section === section)
                            .map((item) => (
                                <li key={item.key}>
                                    <a
                                        href="#"
                                        className={activeView === item.key ? "active" : ""}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate(item.key);
                                        }}
                                    >
                                        <span className="nav-icon">{item.icon}</span> {item.label}
                                    </a>
                                </li>
                            ))}
                    </ul>
                </div>
            ))}

            {/* Footer */}
            <div className="sidebar-footer">
                <div className="system-status">
                    <div className="status-dot" />
                    <div className="status-text">
                        Reactor: <span>OPERATIONAL</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
