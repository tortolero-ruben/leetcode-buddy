import React from 'react';
import { Link } from 'react-router-dom';
import {
    Brain, Target, TrendingUp, Clock, CheckCircle,
    BarChart3, Zap, ArrowRight, Sparkles, Repeat
} from 'lucide-react';

const Feature = ({ icon: Icon, title, description }) => (
    <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-light)',
        borderRadius: '16px',
        padding: '28px',
        transition: 'all 0.2s ease'
    }}>
        <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(59, 130, 246, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
        }}>
            <Icon size={24} color="#3b82f6" />
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '8px' }}>
            {title}
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            {description}
        </p>
    </div>
);

const Stat = ({ value, label }) => (
    <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '36px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
            {value}
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{label}</div>
    </div>
);

export default function Landing() {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
            {/* Nav */}
            <nav style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 48px',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#3b82f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Zap size={20} color="#fff" />
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-primary)' }}>
                        Grind Buddy
                    </span>
                </div>
                <Link to="/app" style={{
                    padding: '10px 20px',
                    background: '#3b82f6',
                    color: '#fff',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                }}>
                    Open App
                    <ArrowRight size={16} />
                </Link>
            </nav>

            {/* Hero */}
            <section style={{
                padding: '80px 48px',
                maxWidth: '1200px',
                margin: '0 auto',
                textAlign: 'center'
            }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    borderRadius: '100px',
                    marginBottom: '24px'
                }}>
                    <Sparkles size={16} color="#3b82f6" />
                    <span style={{ fontSize: '13px', color: '#3b82f6', fontWeight: '500' }}>
                        Neetcode 150 + Blind 75 Built-in
                    </span>
                </div>

                <h1 style={{
                    fontSize: '56px',
                    fontWeight: '800',
                    color: 'var(--text-primary)',
                    lineHeight: '1.1',
                    marginBottom: '20px',
                    letterSpacing: '-0.02em'
                }}>
                    Stop forgetting<br />
                    <span style={{ color: '#3b82f6' }}>LeetCode solutions</span>
                </h1>

                <p style={{
                    fontSize: '18px',
                    color: 'var(--text-muted)',
                    maxWidth: '560px',
                    margin: '0 auto 40px',
                    lineHeight: '1.6'
                }}>
                    Grind Buddy uses spaced repetition to help you actually retain
                    problem-solving patterns. Track your progress, identify weaknesses,
                    and ace your next technical interview.
                </p>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '60px' }}>
                    <Link to="/app" style={{
                        padding: '14px 28px',
                        background: '#3b82f6',
                        color: '#fff',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        fontSize: '16px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        Start Grinding
                        <ArrowRight size={18} />
                    </Link>
                    <a href="#features" style={{
                        padding: '14px 28px',
                        background: 'transparent',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        textDecoration: 'none',
                        fontSize: '16px',
                        fontWeight: '500'
                    }}>
                        Learn More
                    </a>
                </div>

                {/* Stats */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '64px',
                    paddingTop: '40px',
                    borderTop: '1px solid var(--border-light)'
                }}>
                    <Stat value="150" label="Neetcode Problems" />
                    <Stat value="75" label="Blind 75 Classics" />
                    <Stat value="18" label="Pattern Categories" />
                </div>
            </section>

            {/* Problem Statement */}
            <section style={{
                padding: '80px 48px',
                background: 'var(--bg-secondary)'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        marginBottom: '24px'
                    }}>
                        The LeetCode Grind Problem
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '32px',
                        marginTop: '40px'
                    }}>
                        <div>
                            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔄</div>
                            <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '8px' }}>
                                Solve and Forget
                            </h3>
                            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                You solve a problem today, can't remember the approach next week.
                            </p>
                        </div>
                        <div>
                            <div style={{ fontSize: '40px', marginBottom: '12px' }}>📊</div>
                            <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '8px' }}>
                                No Visibility
                            </h3>
                            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                Which patterns are you weak at? Hard to know without tracking.
                            </p>
                        </div>
                        <div>
                            <div style={{ fontSize: '40px', marginBottom: '12px' }}>😰</div>
                            <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '8px' }}>
                                Interview Anxiety
                            </h3>
                            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                You've done 200+ problems but still blank out in interviews.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" style={{
                padding: '80px 48px',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <h2 style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        marginBottom: '12px'
                    }}>
                        How Grind Buddy Helps
                    </h2>
                    <p style={{ fontSize: '16px', color: 'var(--text-muted)' }}>
                        A smarter way to prepare for technical interviews
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '20px'
                }}>
                    <Feature
                        icon={Brain}
                        title="Spaced Repetition"
                        description="Problems resurface based on how well you solved them. Master a problem? See it in 30 days. Struggled? Review tomorrow."
                    />
                    <Feature
                        icon={Target}
                        title="Pattern Recognition"
                        description="Track your mastery across 18 pattern categories. Quickly identify and focus on your weakest areas."
                    />
                    <Feature
                        icon={TrendingUp}
                        title="Progress Analytics"
                        description="Visualize your improvement with radar charts and mastery scores. Watch your skills grow over time."
                    />
                    <Feature
                        icon={Clock}
                        title="Smart Review Queue"
                        description="Every day, see exactly which problems need review. No more wondering what to practice."
                    />
                    <Feature
                        icon={CheckCircle}
                        title="Comprehensive Logging"
                        description="Log your attempts with status, notes, and complexity analysis. Build a personal knowledge base."
                    />
                    <Feature
                        icon={BarChart3}
                        title="Built-in Problem Set"
                        description="All 150 Neetcode and 75 Blind 75 problems included. The most curated interview prep list."
                    />
                </div>
            </section>

            {/* How It Works */}
            <section style={{
                padding: '80px 48px',
                background: 'var(--bg-secondary)'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            color: 'var(--text-primary)',
                            marginBottom: '12px'
                        }}>
                            Simple Workflow
                        </h2>
                        <p style={{ fontSize: '16px', color: 'var(--text-muted)' }}>
                            Three steps to better retention
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {[
                            { num: '1', title: 'Solve a problem', desc: 'Work on any Neetcode 150 or Blind 75 problem on LeetCode.' },
                            { num: '2', title: 'Log your attempt', desc: 'Record how it went: first try, needed hints, or viewed solution. Add notes about the key insight.' },
                            { num: '3', title: 'Review when prompted', desc: 'Come back each day. Your review queue shows problems ready for reinforcement.' },
                        ].map((step) => (
                            <div key={step.num} style={{
                                display: 'flex',
                                gap: '20px',
                                alignItems: 'flex-start',
                                padding: '24px',
                                background: 'var(--bg-primary)',
                                borderRadius: '12px',
                                border: '1px solid var(--border-light)'
                            }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '10px',
                                    background: '#3b82f6',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '18px',
                                    fontWeight: '700',
                                    color: '#fff',
                                    flexShrink: 0
                                }}>
                                    {step.num}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>
                                        {step.title}
                                    </h3>
                                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{
                padding: '80px 48px',
                textAlign: 'center'
            }}>
                <h2 style={{
                    fontSize: '36px',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '16px'
                }}>
                    Ready to grind smarter?
                </h2>
                <p style={{
                    fontSize: '16px',
                    color: 'var(--text-muted)',
                    marginBottom: '32px'
                }}>
                    Stop forgetting solutions. Start building lasting knowledge.
                </p>
                <Link to="/app" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '16px 32px',
                    background: '#3b82f6',
                    color: '#fff',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    fontSize: '16px',
                    fontWeight: '600'
                }}>
                    Get Started — It's Free
                    <ArrowRight size={18} />
                </Link>
            </section>

            {/* Footer */}
            <footer style={{
                padding: '24px 48px',
                borderTop: '1px solid var(--border-light)',
                textAlign: 'center'
            }}>
                <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
                    Built for grinders, by grinders. Open source on GitHub.
                </p>
            </footer>
        </div>
    );
}
