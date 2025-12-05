import React, { useState, useEffect } from 'react';
import { Search, Save, ChevronLeft, X } from 'lucide-react';
import { ProblemService, LogService } from '@/services/api';

const STATUS_OPTIONS = [
    { value: "First Try (Optimal)", label: "First Try (Optimal)" },
    { value: "First Try (Suboptimal)", label: "First Try (Suboptimal)" },
    { value: "Needed Hints", label: "Needed Hints" },
    { value: "Viewed Solution", label: "Viewed Solution" },
    { value: "Failed (Review Later)", label: "Failed (Review Later)" },
];

const COMPLEXITIES = ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"];

export function LogProblemModal({ children, onLogSaved, initialProblem = null }) {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(initialProblem ? 2 : 1);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [selectedProblem, setSelectedProblem] = useState(initialProblem);
    const [formData, setFormData] = useState({
        status: "",
        summary: "",
        timeComplexity: "",
        spaceComplexity: ""
    });

    // Update when initialProblem changes
    useEffect(() => {
        if (initialProblem) {
            setSelectedProblem(initialProblem);
            setStep(2);
        }
    }, [initialProblem, open]);

    useEffect(() => {
        const timer = setTimeout(async () => {
            if (searchQuery.length > 1) {
                const results = await ProblemService.searchProblems(searchQuery);
                setSearchResults(results);
            } else {
                setSearchResults([]);
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleSelectProblem = (problem) => {
        setSelectedProblem(problem);
        setStep(2);
    };

    const handleSave = () => {
        if (!selectedProblem || !formData.status || !formData.summary) return;

        const log = {
            problemId: selectedProblem.id,
            problemTitle: selectedProblem.title,
            notes: formData.summary,
            status: formData.status,
            timeComplexity: formData.timeComplexity,
            spaceComplexity: formData.spaceComplexity,
            patterns: selectedProblem.patterns,
            difficulty: selectedProblem.difficulty
        };

        LogService.saveLog(log);
        if (onLogSaved) onLogSaved();

        setOpen(false);
        resetModal();
    };

    const resetModal = () => {
        setStep(initialProblem ? 2 : 1);
        setSearchQuery("");
        setSearchResults([]);
        setSelectedProblem(initialProblem);
        setFormData({ status: "", summary: "", timeComplexity: "", spaceComplexity: "" });
    };

    if (!open) {
        return <span onClick={() => setOpen(true)}>{children}</span>;
    }

    return (
        <>
            <span onClick={() => setOpen(true)}>{children}</span>
            {/* Overlay */}
            <div
                onClick={() => { setOpen(false); resetModal(); }}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.7)',
                    zIndex: 100
                }}
            />
            {/* Modal */}
            <div style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: '480px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                overflow: 'hidden',
                zIndex: 101
            }}>
                {/* Header */}
                <div style={{
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>
                        {step === 1 ? "Log Problem" : selectedProblem?.title}
                    </h2>
                    <button
                        onClick={() => { setOpen(false); resetModal(); }}
                        className="btn-ghost"
                        style={{ padding: '4px' }}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: '20px' }}>
                    {step === 1 ? (
                        <div>
                            <div style={{ position: 'relative', marginBottom: '16px' }}>
                                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Search by name or number..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    autoFocus
                                    style={{ paddingLeft: '40px' }}
                                />
                            </div>

                            <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                                {searchResults.length === 0 && searchQuery.length > 1 && (
                                    <p style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '24px 0' }}>No problems found</p>
                                )}
                                {searchResults.map((problem) => (
                                    <button
                                        key={problem.id}
                                        onClick={() => handleSelectProblem(problem)}
                                        style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '12px',
                                            marginBottom: '6px',
                                            borderRadius: '8px',
                                            background: 'var(--bg-primary)',
                                            border: '1px solid var(--border-light)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                            <span style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '14px' }}>
                                                {problem.id}. {problem.title}
                                            </span>
                                            <span className={`badge ${problem.difficulty === "Easy" ? "badge-success" : problem.difficulty === "Medium" ? "badge-warning" : "badge-danger"}`}>
                                                {problem.difficulty}
                                            </span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '4px' }}>
                                            {problem.patterns.slice(0, 2).map(p => (
                                                <span key={p} className="badge" style={{ fontSize: '11px' }}>{p}</span>
                                            ))}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)', marginBottom: '6px' }}>
                                    Status <span style={{ color: 'var(--accent-rose)' }}>*</span>
                                </label>
                                <select
                                    className="input"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <option value="">Select outcome</option>
                                    {STATUS_OPTIONS.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)', marginBottom: '6px' }}>Time</label>
                                    <select
                                        className="input"
                                        value={formData.timeComplexity}
                                        onChange={(e) => setFormData({ ...formData, timeComplexity: e.target.value })}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <option value="">O(?)</option>
                                        {COMPLEXITIES.map(o => <option key={o} value={o}>{o}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)', marginBottom: '6px' }}>Space</label>
                                    <select
                                        className="input"
                                        value={formData.spaceComplexity}
                                        onChange={(e) => setFormData({ ...formData, spaceComplexity: e.target.value })}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <option value="">O(?)</option>
                                        {COMPLEXITIES.slice(0, 4).map(o => <option key={o} value={o}>{o}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)', marginBottom: '6px' }}>
                                    Notes <span style={{ color: 'var(--accent-rose)' }}>*</span>
                                </label>
                                <textarea
                                    className="input"
                                    placeholder="Key insight or why you failed..."
                                    value={formData.summary}
                                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                    style={{ minHeight: '80px', resize: 'vertical' }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={{
                    padding: '16px 20px',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    justifyContent: step === 2 ? 'space-between' : 'flex-start',
                    alignItems: 'center'
                }}>
                    {step === 2 ? (
                        <>
                            <button className="btn btn-ghost" onClick={() => setStep(1)}>
                                <ChevronLeft size={16} />
                                Back
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleSave}
                                disabled={!formData.status || !formData.summary}
                                style={{ opacity: (!formData.status || !formData.summary) ? 0.5 : 1 }}
                            >
                                <Save size={16} />
                                Save
                            </button>
                        </>
                    ) : (
                        <button className="btn btn-ghost" onClick={() => { setOpen(false); resetModal(); }}>Cancel</button>
                    )}
                </div>
            </div>
        </>
    );
}
