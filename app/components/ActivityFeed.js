"use client";

import { useEffect, useRef } from "react";

export default function ActivityFeed({ logs }) {
    const listRef = useRef(null);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.scrollTop = 0;
        }
    }, [logs.length]);

    const iconMap = {
        info: "🔵",
        success: "🟢",
        warning: "🟡",
        danger: "🔴",
    };

    return (
        <div className="activity-list" ref={listRef}>
            {logs.map((log, i) => (
                <div key={log.id || i} className={`activity-item ${log.type}`}>
                    <span className="log-icon">{iconMap[log.type] || "⚪"}</span>
                    <span
                        className="log-text"
                        dangerouslySetInnerHTML={{ __html: log.message }}
                    />
                    <span className="log-time">{log.time}</span>
                </div>
            ))}
            {logs.length === 0 && (
                <div className="empty-state">
                    <span className="empty-icon">📡</span>
                    Awaiting reactor telemetry…
                </div>
            )}
        </div>
    );
}
