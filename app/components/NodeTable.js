"use client";

export default function NodeTable({ nodes, onDelete }) {
    if (nodes.length === 0) {
        return (
            <div className="empty-state">
                <span className="empty-icon">🖧</span>
                No reactor nodes registered yet
            </div>
        );
    }

    return (
        <div className="node-table-wrap">
            <table className="node-table">
                <thead>
                    <tr>
                        <th>Node Name</th>
                        <th>IP Address</th>
                        <th>Port</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {nodes.map((node, i) => (
                        <tr key={node.id || i}>
                            <td>{node.name}</td>
                            <td>{node.ip}</td>
                            <td>{node.port}</td>
                            <td>
                                <span className={`status-badge ${node.status}`}>
                                    <span className="s-dot" />
                                    {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn-remove"
                                    onClick={() => onDelete(node.id)}
                                    title="Remove node"
                                >
                                    ✕
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
