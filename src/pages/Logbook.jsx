import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { LogService } from '@/services/api';

const STATUSES = ["All", "First Try (Optimal)", "First Try (Suboptimal)", "Needed Hints", "Viewed Solution", "Failed (Review Later)"];

const getBadgeClass = (status) => {
    if (status?.includes("Optimal")) return "badge-success";
    if (status?.includes("Failed")) return "badge-danger";
    if (status?.includes("Hints") || status?.includes("Solution")) return "badge-warning";
    return "";
};

export default function Logbook() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {
        const fetchLogs = async () => {
            setLoading(true);
            try {
                const data = await LogService.getLogs();
                setLogs(data);
            } catch (err) {
                console.error('Failed to fetch logs:', err);
            }
            setLoading(false);
        };
        fetchLogs();
    }, []);

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const title = log.problemTitle || log.problem_title || '';
            const notes = log.notes || '';
            const matchesSearch = title.toLowerCase().includes(search.toLowerCase()) ||
                notes.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === "All" || log.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [logs, search, statusFilter]);

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
                <div style={{ color: 'var(--text-muted)' }}>Loading...</div>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1>Logbook</h1>
                    <p>History of all your problem attempts</p>
                </div>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                    <input
                        type="text"
                        className="input"
                        placeholder="Search problems..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ paddingLeft: '40px' }}
                    />
                </div>
                <div style={{ position: 'relative' }}>
                    <Filter size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none' }} />
                    <select
                        className="input"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ paddingLeft: '40px', width: '200px', cursor: 'pointer' }}
                    >
                        {STATUSES.map(s => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                            <th style={{ textAlign: 'left', padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Problem</th>
                            <th style={{ textAlign: 'left', padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                            <th style={{ textAlign: 'left', padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Patterns</th>
                            <th style={{ textAlign: 'right', padding: '14px 20px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs.length === 0 ? (
                            <tr>
                                <td colSpan={4} style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--text-dim)' }}>
                                    No logs found
                                </td>
                            </tr>
                        ) : (
                            filteredLogs.map((log) => (
                                <tr key={log.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '14px' }}>
                                            {log.problemTitle || log.problem_title || `Problem #${log.problemId || log.problem_id}`}
                                        </div>
                                        {log.notes && (
                                            <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '2px', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {log.notes}
                                            </div>
                                        )}
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <span className={`badge ${getBadgeClass(log.status)}`}>
                                            {log.status?.split('(')[0]?.trim() || 'Unknown'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {log.patterns?.slice(0, 2).map(p => (
                                                <span key={p} className="badge">{p}</span>
                                            ))}
                                            {log.patterns?.length > 2 && (
                                                <span className="badge">+{log.patterns.length - 2}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td style={{ padding: '14px 20px', textAlign: 'right', fontSize: '13px', color: 'var(--text-muted)' }}>
                                        {new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Count */}
            {filteredLogs.length > 0 && (
                <p style={{ fontSize: '13px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '16px' }}>
                    Showing {filteredLogs.length} of {logs.length} logs
                </p>
            )}
        </div>
    );
}
