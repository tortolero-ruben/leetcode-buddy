import React, { useMemo, useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { TrendingUp, AlertTriangle } from 'lucide-react';
import { LogService } from '@/services/api';

export default function Analytics() {
    const [patternStats, setPatternStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const stats = await LogService.getPatternStats();
                setPatternStats(stats);
            } catch (err) {
                console.error('Failed to fetch stats:', err);
            }
            setLoading(false);
        };
        fetchStats();
    }, []);

    const { barData, radarData, avgMastery } = useMemo(() => {
        const chartData = patternStats.map(stat => ({
            name: stat.pattern,
            mastery: stat.mastery,
            total: stat.total,
            fullMark: 100
        }));

        const sortedBarData = [...chartData].sort((a, b) => a.mastery - b.mastery);
        const avg = chartData.length > 0 ? Math.round(chartData.reduce((acc, d) => acc + d.mastery, 0) / chartData.length) : 0;

        return { barData: sortedBarData, radarData: chartData, avgMastery: avg };
    }, [patternStats]);


    const getColor = (mastery) => {
        if (mastery >= 70) return '#10b981';
        if (mastery >= 40) return '#f59e0b';
        return '#f43f5e';
    };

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
                    <h1>Analytics</h1>
                    <p>Track your progress and identify weak patterns</p>
                </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
                <div className="stats-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <TrendingUp size={18} color="#10b981" />
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Average Mastery</span>
                    </div>
                    <span className="value">{avgMastery}%</span>
                    <div className="label">across {barData.length} patterns</div>
                </div>

                <div className="stats-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <AlertTriangle size={18} color="#f43f5e" />
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Weakest Pattern</span>
                    </div>
                    <span className="value" style={{ fontSize: '24px' }}>{barData[0]?.name || 'N/A'}</span>
                    <div className="label">{barData[0]?.mastery ?? 0}% mastery</div>
                </div>
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {/* Radar */}
                <div className="chart-card">
                    <h3>Performance Radar</h3>
                    {radarData.length > 0 ? (
                        <div style={{ height: '300px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                    <PolarGrid stroke="#334155" />
                                    <PolarAngleAxis
                                        dataKey="name"
                                        tick={{ fill: '#94a3b8', fontSize: 11 }}
                                        tickLine={false}
                                    />
                                    <PolarRadiusAxis
                                        angle={90}
                                        domain={[0, 100]}
                                        tick={{ fill: '#64748b', fontSize: 10 }}
                                        axisLine={false}
                                        tickCount={5}
                                    />
                                    <Radar
                                        dataKey="mastery"
                                        stroke="#3b82f6"
                                        fill="#3b82f6"
                                        fillOpacity={0.25}
                                        strokeWidth={2}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            background: '#1e293b',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            color: '#e2e8f0'
                                        }}
                                        formatter={(value) => [`${value}%`, 'Mastery']}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
                            Log problems to see your radar
                        </div>
                    )}
                </div>

                {/* Bar Chart */}
                <div className="chart-card">
                    <h3>Pattern Mastery</h3>
                    {barData.length > 0 ? (
                        <div style={{ height: '300px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={barData}
                                    layout="vertical"
                                    margin={{ top: 5, right: 20, left: 5, bottom: 5 }}
                                >
                                    <XAxis type="number" domain={[0, 100]} hide />
                                    <YAxis
                                        dataKey="name"
                                        type="category"
                                        width={80}
                                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                        contentStyle={{
                                            background: '#1e293b',
                                            border: '1px solid #334155',
                                            borderRadius: '8px',
                                            fontSize: '13px',
                                            color: '#e2e8f0'
                                        }}
                                        formatter={(value) => [`${value}%`, 'Mastery']}
                                    />
                                    <Bar dataKey="mastery" radius={[0, 4, 4, 0]} barSize={18}>
                                        {barData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={getColor(entry.mastery)} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
                            Log problems to see analytics
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
