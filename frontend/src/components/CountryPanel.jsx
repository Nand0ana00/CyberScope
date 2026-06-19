import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, ShieldAlert, Zap, Target, TrendingUp } from 'lucide-react';

const SEVERITY_COLORS = {
    Critical: '#ef4444',
    High: '#f59e0b',
    Medium: '#eab308',
    Low: '#10b981',
};

const CountryPanel = ({ countryName, attacks, onClose }) => {
    const stats = useMemo(() => {
        if (!countryName) return null;

        const incoming = attacks.filter(a => a.targetCountry === countryName);
        const outgoing = attacks.filter(a => a.sourceCountry === countryName);

        const typesCount = {};
        incoming.forEach(a => {
            typesCount[a.attackType] = (typesCount[a.attackType] || 0) + 1;
        });
        const topAttackTypes = Object.entries(typesCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4);

        const severityCount = { Critical: 0, High: 0, Medium: 0, Low: 0 };
        incoming.forEach(a => {
            if (severityCount[a.severity] !== undefined) severityCount[a.severity]++;
        });

        const attackers = {};
        incoming.forEach(a => {
            attackers[a.sourceCountry] = (attackers[a.sourceCountry] || 0) + 1;
        });
        const topAttackers = Object.entries(attackers)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        const riskScore = Math.min(100, Math.round(
            severityCount.Critical * 10 +
            severityCount.High * 5 +
            severityCount.Medium * 2 +
            severityCount.Low * 1
        ));

        return { incoming: incoming.length, outgoing: outgoing.length, topAttackTypes, severityCount, topAttackers, riskScore };
    }, [countryName, attacks]);

    return (
        <AnimatePresence>
            {countryName && stats && (
                <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="fixed top-0 right-0 h-full w-full max-w-sm z-50 flex flex-col overflow-y-auto"
                    style={{
                        background: 'rgba(2, 6, 23, 0.95)',
                        backdropFilter: 'blur(20px)',
                        borderLeft: '1px solid rgba(59, 130, 246, 0.3)',
                    }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-5 border-b border-slate-800 sticky top-0 bg-slate-950/90 z-10">
                        <div className="flex items-center gap-3">
                            <Globe className="w-6 h-6 text-blue-400" />
                            <div>
                                <h2 className="text-lg font-bold font-mono text-white tracking-wide">{countryName.toUpperCase()}</h2>
                                <span className="text-xs text-gray-500 font-mono">COUNTRY THREAT PROFILE</span>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="p-5 space-y-5 flex-1">
                        {/* Risk Score Gauge */}
                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">RISK SCORE</span>
                                <span
                                    className="text-2xl font-bold font-mono"
                                    style={{ color: stats.riskScore > 70 ? '#ef4444' : stats.riskScore > 40 ? '#f59e0b' : '#10b981' }}
                                >
                                    {stats.riskScore}
                                </span>
                            </div>
                            <div className="w-full bg-slate-800 rounded-full h-2">
                                <motion.div
                                    className="h-2 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${stats.riskScore}%` }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                    style={{
                                        background: stats.riskScore > 70
                                            ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
                                            : stats.riskScore > 40
                                                ? 'linear-gradient(90deg, #10b981, #f59e0b)'
                                                : 'linear-gradient(90deg, #3b82f6, #10b981)',
                                    }}
                                />
                            </div>
                        </div>

                        {/* Incoming / Outgoing */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                                <Target className="w-5 h-5 text-red-400 mx-auto mb-1" />
                                <div className="text-2xl font-bold font-mono text-red-400">{stats.incoming}</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Attacks Received</div>
                            </div>
                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center">
                                <Zap className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                                <div className="text-2xl font-bold font-mono text-blue-400">{stats.outgoing}</div>
                                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Attacks Launched</div>
                            </div>
                        </div>

                        {/* Severity Breakdown */}
                        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <ShieldAlert className="w-4 h-4 text-gray-400" />
                                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Severity Breakdown</span>
                            </div>
                            <div className="space-y-2">
                                {Object.entries(stats.severityCount).map(([sev, count]) => {
                                    const total = stats.incoming || 1;
                                    const pct = Math.round((count / total) * 100);
                                    return (
                                        <div key={sev}>
                                            <div className="flex justify-between text-xs font-mono mb-1">
                                                <span style={{ color: SEVERITY_COLORS[sev] }}>{sev}</span>
                                                <span className="text-gray-400">{count} ({pct}%)</span>
                                            </div>
                                            <div className="w-full bg-slate-800 rounded-full h-1.5">
                                                <motion.div
                                                    className="h-1.5 rounded-full"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${pct}%` }}
                                                    transition={{ duration: 0.6, delay: 0.1 }}
                                                    style={{ backgroundColor: SEVERITY_COLORS[sev] }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Top Attack Types */}
                        {stats.topAttackTypes.length > 0 && (
                            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <Zap className="w-4 h-4 text-gray-400" />
                                    <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Top Attack Vectors</span>
                                </div>
                                <div className="space-y-2">
                                    {stats.topAttackTypes.map(([type, count], i) => (
                                        <div key={type} className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono text-blue-500">#{i + 1}</span>
                                                <span className="text-gray-300 font-mono">{type}</span>
                                            </div>
                                            <span className="text-xs bg-slate-800 px-2 py-0.5 rounded font-mono text-gray-400">{count}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Top Attacker Nations */}
                        {stats.topAttackers.length > 0 && (
                            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <TrendingUp className="w-4 h-4 text-gray-400" />
                                    <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Top Threat Actors</span>
                                </div>
                                <div className="space-y-2">
                                    {stats.topAttackers.map(([country, count], i) => (
                                        <div key={country} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-1 h-5 rounded-full"
                                                    style={{
                                                        backgroundColor: i === 0 ? '#ef4444' : i === 1 ? '#f59e0b' : '#3b82f6',
                                                    }}
                                                />
                                                <span className="text-sm font-mono text-gray-300">{country}</span>
                                            </div>
                                            <span className="text-xs font-mono text-gray-500">{count} attacks</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {stats.incoming === 0 && stats.outgoing === 0 && (
                            <div className="text-center py-8 text-gray-500 font-mono text-sm">
                                No activity recorded for this country yet.
                            </div>
                        )}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CountryPanel;
