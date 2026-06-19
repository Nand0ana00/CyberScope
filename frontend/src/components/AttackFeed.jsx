import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Server, Shield, Database, Lock, Activity, Zap } from 'lucide-react';

const SEVERITY_STYLES = {
    Critical: { badge: 'text-red-400 border-red-500/60 bg-red-500/10', dot: 'bg-red-400', pulse: true },
    High: { badge: 'text-orange-400 border-orange-500/60 bg-orange-500/10', dot: 'bg-orange-400', pulse: false },
    Medium: { badge: 'text-yellow-400 border-yellow-500/60 bg-yellow-500/10', dot: 'bg-yellow-400', pulse: false },
    Low: { badge: 'text-green-400 border-green-500/60 bg-green-500/10', dot: 'bg-green-400', pulse: false },
};

const getAttackIcon = (type) => {
    switch (type) {
        case 'DDoS': return <Server className="w-3.5 h-3.5" />;
        case 'Malware': return <AlertTriangle className="w-3.5 h-3.5" />;
        case 'Phishing': return <Shield className="w-3.5 h-3.5" />;
        case 'SQL Injection': return <Database className="w-3.5 h-3.5" />;
        case 'Ransomware': return <Lock className="w-3.5 h-3.5" />;
        case 'XSS': return <Zap className="w-3.5 h-3.5" />;
        default: return <Activity className="w-3.5 h-3.5" />;
    }
};

const AttackFeed = ({ attacks, onAttackClick }) => {
    const displayedAttacks = attacks.slice(0, 50);

    return (
        <div className="glass-panel h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800 flex-shrink-0">
                <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    <h2 className="text-sm font-bold font-mono tracking-widest text-white uppercase">Live Threat Feed</h2>
                </div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">{displayedAttacks.length}/50</span>
                </div>
            </div>

            {/* Feed */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
                <AnimatePresence initial={false}>
                    {displayedAttacks.map((attack) => {
                        const style = SEVERITY_STYLES[attack.severity] || SEVERITY_STYLES.Low;
                        return (
                            <motion.div
                                key={attack.id}
                                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                transition={{ duration: 0.25 }}
                                onClick={() => onAttackClick(attack)}
                                className="rounded-lg p-2.5 text-xs cursor-pointer transition-all duration-150 border border-slate-800/50 hover:border-blue-500/40 hover:bg-slate-800/50"
                                style={{ background: 'rgba(15, 23, 42, 0.6)' }}
                            >
                                {/* Top line: time + severity */}
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-gray-600 font-mono text-[10px]">
                                        {new Date(attack.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                    </span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded border font-mono font-bold ${style.badge}`}>
                                        {attack.severity.toUpperCase()}
                                    </span>
                                </div>

                                {/* Route line */}
                                <div className="flex items-center gap-1 mb-1.5 font-mono">
                                    <span className="text-blue-400 font-semibold truncate max-w-[90px]">{attack.sourceCountry}</span>
                                    <span className="text-gray-600 flex-shrink-0">→</span>
                                    <span className="text-red-400 font-semibold truncate max-w-[90px]">{attack.targetCountry}</span>
                                </div>

                                {/* Attack type + icon */}
                                <div className="flex items-center gap-1.5 text-gray-400">
                                    <span className="text-purple-400">{getAttackIcon(attack.attackType)}</span>
                                    <span className="font-mono">{attack.attackType}</span>
                                    {attack.isLiveFallback && (
                                        <span className="ml-auto text-[9px] text-yellow-600 font-mono">DEMO</span>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {attacks.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600 font-mono text-xs">
                        <Activity className="w-6 h-6 mb-2 opacity-40" />
                        <span>Monitoring for threats...</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AttackFeed;
