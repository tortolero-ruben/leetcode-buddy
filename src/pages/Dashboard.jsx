import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle, ArrowUp, Clock, Tag, Sparkles, ExternalLink, Flame, TrendingUp } from 'lucide-react';
import { LogProblemModal } from '@/components/LogProblemModal';
import { LogService } from '@/services/api';
import { useToast } from '@/contexts/ToastContext';

const StatsCard = ({ value, trend, label, icon: Icon, iconColor }) => (
    <div className="stats-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            {Icon && <Icon size={18} color={iconColor || 'var(--text-dim)'} />}
            {trend && (
                <span className="trend">
                    <ArrowUp size={12} />
                    {trend}
                </span>
            )}
        </div>
        <span className="value">{value}</span>
        <div className="label">{label}</div>
    </div>
);

const ReviewItem = ({ log, onLogSaved }) => {
    const problemForModal = {
        id: log.problemId || log.problem_id,
        title: log.problemTitle || log.problem_title || `Problem #${log.problemId || log.problem_id}`,
        patterns: log.patterns || [],
        difficulty: log.difficulty || 'Medium'
    };

    return (
        <div className="review-item">
            <div className="indicator" />
            <div className="content">
                <div className="title">{problemForModal.title}</div>
                <div className="meta" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} />
                        Due today
                    </span>
                    {log.patterns && log.patterns.length > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Tag size={12} />
                            {log.patterns.slice(0, 2).join(', ')}
                        </span>
                    )}
                </div>
            </div>
            <LogProblemModal onLogSaved={onLogSaved} initialProblem={problemForModal}>
                <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                    Review
                </button>
            </LogProblemModal>
        </div>
    );
};

const SuggestedProblem = ({ problem, onLogSaved }) => {
    const difficultyColor = {
        'Easy': { bg: 'rgba(16, 185, 129, 0.1)', text: '#10b981' },
        'Medium': { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b' },
        'Hard': { bg: 'rgba(244, 63, 94, 0.1)', text: '#f43f5e' }
    }[problem.difficulty] || { bg: 'rgba(255,255,255,0.1)', text: '#fff' };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            borderRadius: '10px'
        }}>
            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                        {problem.title}
                    </span>
                    <span style={{
                        fontSize: '11px',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        background: difficultyColor.bg,
                        color: difficultyColor.text
                    }}>
                        {problem.difficulty}
                    </span>
                    {problem.blind75 && (
                        <span style={{
                            fontSize: '10px',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            background: 'rgba(59, 130, 246, 0.1)',
                            color: '#3b82f6'
                        }}>
                            Blind 75
                        </span>
                    )}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                    {problem.patterns[0]}
                </div>
            </div>
            <a
                href={`https://leetcode.com/problems/${problem.title.toLowerCase().replace(/\s+/g, '-')}/`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}
            >
                <ExternalLink size={12} />
                Solve
            </a>
            <LogProblemModal onLogSaved={onLogSaved} initialProblem={problem}>
                <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                    Log
                </button>
            </LogProblemModal>
        </div>
    );
};

// Skeleton loader component
const Skeleton = ({ width = '100%', height = '20px' }) => (
    <div style={{
        width,
        height,
        background: 'linear-gradient(90deg, var(--bg-tertiary) 0%, var(--bg-secondary) 50%, var(--bg-tertiary) 100%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        borderRadius: '6px'
    }} />
);

export default function Dashboard() {
    const [dueReviews, setDueReviews] = useState([]);
    const [recommended, setRecommended] = useState([]);
    const [stats, setStats] = useState({ streak: 0, solved: 0, mastery: 0 });
    const [loading, setLoading] = useState(true);
    const toast = useToast();

    const fetchData = async () => {
        setLoading(true);
        try {
            const [reviews, recs, streakData, masteryData, logs] = await Promise.all([
                LogService.getDueReviews(),
                LogService.getRecommendedProblems(4),
                LogService.getStreakStats(),
                LogService.getMasteryStats(),
                LogService.getLogs()
            ]);

            setDueReviews(reviews);
            setRecommended(recs);

            const totalSolved = new Set(logs.map(l => l.problemId || l.problem_id)).size;
            const thisWeekLogs = logs.filter(l => {
                const logDate = new Date(l.timestamp);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return logDate > weekAgo;
            });

            setStats({
                streak: streakData.currentStreak || 0,
                solved: totalSolved,
                weeklyGains: thisWeekLogs.length,
                mastery: masteryData.masteryScore || 0
            });
        } catch (err) {
            console.error('Failed to fetch data:', err);
            toast.error('Failed to load dashboard data');
        }
        setLoading(false);
    };

    const handleLogSaved = async () => {
        toast.success('Problem logged successfully!');
        await fetchData();
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>
                        {loading ? 'Loading...' : `You have ${dueReviews.length} problem${dueReviews.length !== 1 ? 's' : ''} to review today`}
                    </p>
                </div>
                <LogProblemModal onLogSaved={handleLogSaved}>
                    <button className="btn btn-primary">
                        <Plus size={18} />
                        Log Problem
                    </button>
                </LogProblemModal>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {loading ? (
                    <>
                        <div className="stats-card"><Skeleton height="60px" /></div>
                        <div className="stats-card"><Skeleton height="60px" /></div>
                        <div className="stats-card"><Skeleton height="60px" /></div>
                    </>
                ) : (
                    <>
                        <StatsCard
                            value={stats.streak}
                            icon={Flame}
                            iconColor={stats.streak > 0 ? '#f59e0b' : 'var(--text-dim)'}
                            label="Day streak"
                        />
                        <StatsCard
                            value={stats.solved}
                            trend={stats.weeklyGains > 0 ? `+${stats.weeklyGains}` : null}
                            icon={CheckCircle}
                            iconColor="#10b981"
                            label="Problems solved"
                        />
                        <StatsCard
                            value={`${stats.mastery}%`}
                            icon={TrendingUp}
                            iconColor="#3b82f6"
                            label="Mastery score"
                        />
                    </>
                )}
            </div>

            {/* Two column layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                {/* Review Queue */}
                <div>
                    <div className="section-header">
                        <h2 className="section-title">Review Queue</h2>
                        <span className="section-meta">
                            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                    </div>

                    {loading ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="review-item" style={{ padding: '16px' }}>
                                    <Skeleton height="16px" width="60%" />
                                    <div style={{ marginTop: '8px' }}><Skeleton height="12px" width="40%" /></div>
                                </div>
                            ))}
                        </div>
                    ) : dueReviews.length === 0 ? (
                        <div className="empty-state" style={{ padding: '32px' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'rgba(16, 185, 129, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 12px'
                            }}>
                                <CheckCircle size={20} color="#10b981" />
                            </div>
                            <h3 style={{ fontSize: '15px' }}>All caught up!</h3>
                            <p style={{ fontSize: '13px' }}>No reviews due today.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {dueReviews.slice(0, 5).map((log) => (
                                <ReviewItem key={log.id} log={log} onLogSaved={handleLogSaved} />
                            ))}
                            {dueReviews.length > 5 && (
                                <p style={{ fontSize: '13px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '8px' }}>
                                    +{dueReviews.length - 5} more to review
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Suggested Problems */}
                <div>
                    <div className="section-header">
                        <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Sparkles size={16} color="#3b82f6" />
                            Suggested Problems
                        </h2>
                        <span className="section-meta">Based on your progress</span>
                    </div>

                    {loading ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} style={{ padding: '16px', background: 'var(--bg-secondary)', borderRadius: '10px' }}>
                                    <Skeleton height="16px" width="70%" />
                                    <div style={{ marginTop: '8px' }}><Skeleton height="12px" width="30%" /></div>
                                </div>
                            ))}
                        </div>
                    ) : recommended.length === 0 ? (
                        <div className="empty-state" style={{ padding: '32px' }}>
                            <h3 style={{ fontSize: '15px' }}>All done!</h3>
                            <p style={{ fontSize: '13px' }}>You've attempted all problems.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {recommended.map((problem) => (
                                <SuggestedProblem key={problem.id} problem={problem} onLogSaved={handleLogSaved} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Shimmer animation */}
            <style>{`
                @keyframes shimmer {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
            `}</style>
        </div>
    );
}
