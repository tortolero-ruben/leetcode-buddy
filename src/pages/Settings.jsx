import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, RotateCcw, Info, Zap, Brain, Clock } from 'lucide-react';
import { SettingsService } from '@/services/settings';

const Toggle = ({ checked, onChange, label, description }) => (
    <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '16px 0',
        borderBottom: '1px solid var(--border-light)'
    }}>
        <div style={{ flex: 1, paddingRight: '16px' }}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
                {label}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                {description}
            </div>
        </div>
        <button
            onClick={() => onChange(!checked)}
            style={{
                width: '44px',
                height: '24px',
                borderRadius: '12px',
                background: checked ? '#3b82f6' : 'var(--bg-tertiary)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                transition: 'background 0.2s'
            }}
        >
            <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#fff',
                position: 'absolute',
                top: '3px',
                left: checked ? '23px' : '3px',
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
            }} />
        </button>
    </div>
);

const NumberInput = ({ value, onChange, label, min, max, step = 1 }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{label}</span>
        <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(Number(e.target.value))}
            style={{
                width: '70px',
                padding: '6px 10px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                color: 'var(--text-primary)',
                fontSize: '13px',
                textAlign: 'center'
            }}
        />
    </div>
);

const Section = ({ icon: Icon, title, children }) => (
    <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-light)',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '16px'
    }}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--border-light)'
        }}>
            <Icon size={18} color="#3b82f6" />
            <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', margin: 0 }}>
                {title}
            </h3>
        </div>
        {children}
    </div>
);

export default function Settings() {
    const [settings, setSettings] = useState(null);
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSettings = async () => {
            const data = await SettingsService.getSettings();
            setSettings(data);
            setLoading(false);
        };
        loadSettings();
    }, []);

    const updateSetting = async (key, value) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        await SettingsService.saveSettings(newSettings);
        showSaved();
    };

    const updateNestedSetting = async (parent, key, value) => {
        const newSettings = {
            ...settings,
            [parent]: { ...settings[parent], [key]: value }
        };
        setSettings(newSettings);
        await SettingsService.saveSettings(newSettings);
        showSaved();
    };

    const showSaved = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleReset = async () => {
        const defaults = await SettingsService.resetToDefaults();
        setSettings(defaults);
        showSaved();
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
                <div className="loading-spinner" />
            </div>
        );
    }

    if (!settings) return null;

    return (
        <div>
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1>Settings</h1>
                    <p>Configure spaced repetition and learning preferences</p>
                </div>
                <button className="btn btn-ghost" onClick={handleReset}>
                    <RotateCcw size={16} />
                    Reset to Defaults
                </button>
            </div>

            {/* Saved indicator */}
            {saved && (
                <div style={{
                    position: 'fixed',
                    bottom: '24px',
                    right: '24px',
                    padding: '12px 20px',
                    background: '#10b981',
                    color: '#fff',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    zIndex: 100
                }}>
                    Settings saved
                </div>
            )}

            {/* Algorithm Section */}
            <Section icon={Brain} title="Spaced Repetition Algorithm">
                <Toggle
                    checked={settings.useProgressiveIntervals}
                    onChange={(v) => updateSetting('useProgressiveIntervals', v)}
                    label="Progressive Intervals (SM-2)"
                    description="Intervals grow with each successful review (1 → 3 → 7 → 14 → 30+ days). When off, uses fixed intervals based on performance."
                />
                <Toggle
                    checked={settings.useEaseFactor}
                    onChange={(v) => updateSetting('useEaseFactor', v)}
                    label="Adaptive Ease Factor"
                    description="Problems you find difficult will have shorter intervals. Problems you find easy will have longer intervals. Adjusts automatically based on your history."
                />
                <Toggle
                    checked={settings.progressiveSettings.lapseReset}
                    onChange={(v) => updateNestedSetting('progressiveSettings', 'lapseReset', v)}
                    label="Reset on Lapse"
                    description="When you fail a previously mastered problem, reset it back to the beginning of the learning queue."
                />
            </Section>

            {/* Interval Tuning */}
            <Section icon={Clock} title="Interval Settings">
                <div style={{
                    padding: '12px 16px',
                    background: 'rgba(59, 130, 246, 0.1)',
                    borderRadius: '8px',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px'
                }}>
                    <Info size={16} color="#3b82f6" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                        These settings control how review intervals are calculated. Higher values = less frequent reviews.
                    </span>
                </div>

                <NumberInput
                    label="Initial interval (days)"
                    value={settings.progressiveSettings.initialInterval}
                    min={1}
                    max={7}
                    onChange={(v) => updateNestedSetting('progressiveSettings', 'initialInterval', v)}
                />
                <NumberInput
                    label="Easy bonus multiplier"
                    value={settings.progressiveSettings.easyBonus}
                    min={1.0}
                    max={2.0}
                    step={0.1}
                    onChange={(v) => updateNestedSetting('progressiveSettings', 'easyBonus', v)}
                />
                <NumberInput
                    label="Global interval modifier"
                    value={settings.progressiveSettings.intervalModifier}
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    onChange={(v) => updateNestedSetting('progressiveSettings', 'intervalModifier', v)}
                />
                <NumberInput
                    label="Maximum interval (days)"
                    value={settings.progressiveSettings.maxInterval}
                    min={30}
                    max={365}
                    onChange={(v) => updateNestedSetting('progressiveSettings', 'maxInterval', v)}
                />
            </Section>

            {/* Fixed Intervals (when progressive is off) */}
            {!settings.useProgressiveIntervals && (
                <Section icon={Zap} title="Fixed Intervals">
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                        Days until next review based on performance:
                    </p>
                    <NumberInput
                        label="First Try (Optimal)"
                        value={settings.baseIntervals.optimal}
                        min={1}
                        max={90}
                        onChange={(v) => updateNestedSetting('baseIntervals', 'optimal', v)}
                    />
                    <NumberInput
                        label="First Try (Suboptimal)"
                        value={settings.baseIntervals.suboptimal}
                        min={1}
                        max={60}
                        onChange={(v) => updateNestedSetting('baseIntervals', 'suboptimal', v)}
                    />
                    <NumberInput
                        label="Needed Hints"
                        value={settings.baseIntervals.hints}
                        min={1}
                        max={30}
                        onChange={(v) => updateNestedSetting('baseIntervals', 'hints', v)}
                    />
                    <NumberInput
                        label="Viewed Solution"
                        value={settings.baseIntervals.solution}
                        min={1}
                        max={14}
                        onChange={(v) => updateNestedSetting('baseIntervals', 'solution', v)}
                    />
                    <NumberInput
                        label="Failed"
                        value={settings.baseIntervals.failed}
                        min={1}
                        max={7}
                        onChange={(v) => updateNestedSetting('baseIntervals', 'failed', v)}
                    />
                </Section>
            )}

            {/* Ease Factor Settings */}
            {settings.useEaseFactor && (
                <Section icon={Brain} title="Ease Factor Tuning">
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                        The ease factor multiplies your interval. Higher = longer between reviews.
                    </p>
                    <NumberInput
                        label="Starting ease factor"
                        value={settings.easeSettings.initialEase}
                        min={1.5}
                        max={3.5}
                        step={0.1}
                        onChange={(v) => updateNestedSetting('easeSettings', 'initialEase', v)}
                    />
                    <NumberInput
                        label="Minimum ease factor"
                        value={settings.easeSettings.minEase}
                        min={1.0}
                        max={2.0}
                        step={0.1}
                        onChange={(v) => updateNestedSetting('easeSettings', 'minEase', v)}
                    />
                    <NumberInput
                        label="Ease bonus (on optimal)"
                        value={settings.easeSettings.easeBonus}
                        min={0.05}
                        max={0.5}
                        step={0.05}
                        onChange={(v) => updateNestedSetting('easeSettings', 'easeBonus', v)}
                    />
                    <NumberInput
                        label="Ease penalty (on failure)"
                        value={settings.easeSettings.easePenalty}
                        min={0.1}
                        max={0.5}
                        step={0.05}
                        onChange={(v) => updateNestedSetting('easeSettings', 'easePenalty', v)}
                    />
                </Section>
            )}
        </div>
    );
}
