"use client";

import { useEffect, useRef } from "react";

export default function StatCard({ label, value, unit, icon, trend, trendDir, colorClass }) {
    const valueRef = useRef(null);
    const prevValue = useRef(value);

    useEffect(() => {
        if (prevValue.current !== value && valueRef.current) {
            valueRef.current.classList.add("updating");
            const timer = setTimeout(() => valueRef.current?.classList.remove("updating"), 350);
            prevValue.current = value;
            return () => clearTimeout(timer);
        }
    }, [value]);

    return (
        <div className={`stat-card ${colorClass}`}>
            <div className="card-top">
                <span className="label">{label}</span>
                <div className="icon-ring">{icon}</div>
            </div>
            <div className="value" ref={valueRef}>
                {value}
                <span className="unit">{unit}</span>
            </div>
            <div className={`trend ${trendDir}`}>
                {trendDir === "up" ? "▲" : "▼"} {trend}
                <span className="label-period">vs last cycle</span>
            </div>
        </div>
    );
}
