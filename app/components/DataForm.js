"use client";

import { useState } from "react";

const VALIDATORS = {
    name: {
        validate: (v) => /^[A-Za-z][A-Za-z0-9\-_ ]{2,}$/.test(v.trim()),
        msg: "Min 3 chars, must start with a letter (alphanumeric, hyphens, underscores)",
    },
    ip: {
        validate: (v) =>
            /^((25[0-5]|2[0-4]\d|[01]?\d?\d)\.){3}(25[0-5]|2[0-4]\d|[01]?\d?\d)$/.test(
                v.trim()
            ),
        msg: "Enter a valid IPv4 address (e.g. 192.168.1.10)",
    },
    port: {
        validate: (v) => {
            const n = Number(v);
            return Number.isInteger(n) && n >= 1 && n <= 65535;
        },
        msg: "Port must be a number between 1 and 65535",
    },
    status: {
        validate: (v) => v !== "",
        msg: "Select a status for this node",
    },
};

export default function DataForm({ onSubmit }) {
    const [form, setForm] = useState({ name: "", ip: "", port: "", status: "" });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (touched[field]) {
            validateField(field, value);
        }
    };

    const validateField = (field, value) => {
        const v = VALIDATORS[field];
        if (v && !v.validate(value)) {
            setErrors((prev) => ({ ...prev, [field]: v.msg }));
            return false;
        }
        setErrors((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
        return true;
    };

    const handleBlur = (field) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        validateField(field, form[field]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTouched({ name: true, ip: true, port: true, status: true });

        let valid = true;
        for (const field of ["name", "ip", "port", "status"]) {
            if (!validateField(field, form[field])) valid = false;
        }

        if (valid) {
            onSubmit({
                name: form.name.trim(),
                ip: form.ip.trim(),
                port: Number(form.port),
                status: form.status,
            });
            setForm({ name: "", ip: "", port: "", status: "" });
            setTouched({});
            setErrors({});
        }
    };

    const getFieldClass = (field) => {
        if (!touched[field]) return "";
        return errors[field] ? "error" : "valid";
    };

    return (
        <form onSubmit={handleSubmit} className="form-grid" noValidate>
            <div className="form-group">
                <label>Node Name</label>
                <input
                    type="text"
                    placeholder="e.g. Reactor-Alpha"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={getFieldClass("name")}
                />
                <span className="error-msg">{touched.name && errors.name ? `⚠ ${errors.name}` : ""}</span>
            </div>

            <div className="form-group">
                <label>IP Address</label>
                <input
                    type="text"
                    placeholder="e.g. 10.0.1.42"
                    value={form.ip}
                    onChange={(e) => handleChange("ip", e.target.value)}
                    onBlur={() => handleBlur("ip")}
                    className={getFieldClass("ip")}
                />
                <span className="error-msg">{touched.ip && errors.ip ? `⚠ ${errors.ip}` : ""}</span>
            </div>

            <div className="form-group">
                <label>Port</label>
                <input
                    type="text"
                    placeholder="e.g. 8080"
                    value={form.port}
                    onChange={(e) => handleChange("port", e.target.value)}
                    onBlur={() => handleBlur("port")}
                    className={getFieldClass("port")}
                />
                <span className="error-msg">{touched.port && errors.port ? `⚠ ${errors.port}` : ""}</span>
            </div>

            <div className="form-group">
                <label>Status</label>
                <select
                    value={form.status}
                    onChange={(e) => handleChange("status", e.target.value)}
                    onBlur={() => handleBlur("status")}
                    className={getFieldClass("status")}
                >
                    <option value="">Select status…</option>
                    <option value="online">Online</option>
                    <option value="offline">Offline</option>
                    <option value="maintenance">Maintenance</option>
                </select>
                <span className="error-msg">{touched.status && errors.status ? `⚠ ${errors.status}` : ""}</span>
            </div>

            <button type="submit" className="btn-reactor">
                <span>⚡ Register Reactor Node</span>
            </button>
        </form>
    );
}
