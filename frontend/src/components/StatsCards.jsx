import React, { useMemo, useEffect, useState } from 'react';
import { ShieldAlert, ActivitySquare, Target, Globe, AlertTriangle, Zap } from 'lucide-react';
import { motion, useAnimation } from 'framer-motion';

// Animated Counter helper
const AnimatedCounter = ({ value, className }) => {
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        let start = displayValue;
        if (typeof value !== 'number') {
            setDisplayValue(value);
            return;
        }
        const end = value;
        if (start === end) return;
        const duration = 1000;
        const stepTime = Math.abs(Math.floor(duration / (end - start + 0.1)));
        let current = start;

        const timer = setInterval(() => {
            current += (end > start ? 1 : -1);
            setDisplayValue(current);
            if (current === end) clearInterval(timer);
        }, stepTime);
        return () => clearInterval(timer);
    }, [value, displayValue]);

    return <span className={className}>{displayValue}</span>;
};

const StatCard = ({ title, value, icon: Icon, colorHex, trend }) => {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-panel group p-5 flex flex-col justify-between h-32 border-l-4"
            style={{ borderLeftColor: colorHex }}
        >
            <div className="flex justify-between items-start">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest">{title}</h3>
                <div className="p-2 rounded mix-blend-screen" style={{ backgroundColor: `${colorHex}1A` }}>
                    <Icon className="w-5 h-5" style={{ color: colorHex }} />
                </div>
            </div>

            <div className="flex items-end gap-3 mt-2">
                <AnimatedCounter
                    value={value}
                    className="text-3xl font-mono font-bold text-white tracking-widest soc-glow"
                />
                {trend && (
                    <span className={`text-xs mb-1 ${trend > 0 ? 'text-critical' : 'text-success'}`}>
                        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                )}
            </div>
        </motion.div>
    );
};

const StatsCards = ({ attacks }) => {
    const stats = useMemo(() => {
        const total = attacks.length;
        const critical = attacks.filter(a => a.severity === 'Critical').length;

        const sources = new Set();
        const targets = {};
        const typesCount = {};

        attacks.forEach(a => {
            sources.add(a.sourceCountry);
            sources.add(a.targetCountry);
            targets[a.targetCountry] = (targets[a.targetCountry] || 0) + 1;
            typesCount[a.attackType] = (typesCount[a.attackType] || 0) + 1;
        });

        const activeCountries = sources.size;
        const topTarget = Object.entries(targets).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
        const topAttack = Object.entries(typesCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

        let threatLevel = "ELEVATED";
        if (critical > 5) threatLevel = "HIGH";
        if (critical > 15) threatLevel = "CRITICAL";
        if (attacks.length < 5) threatLevel = "SAFE";

        // Fake trends for visual flair in SOC
        return {
            total,
            critical,
            activeCountries,
            topTarget,
            topAttack,
            threatLevel
        };
    }, [attacks]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard title="Total Attacks" value={stats.total} icon={ActivitySquare} colorHex="#3b82f6" trend={12} />
            <StatCard title="Critical Threats" value={stats.critical} icon={ShieldAlert} colorHex="#ef4444" trend={5} />
            <StatCard title="Active Countries" value={stats.activeCountries} icon={Globe} colorHex="#10b981" />
            <StatCard title="Target Nation" value={stats.topTarget} icon={Target} colorHex="#f59e0b" />
            <StatCard title="Primary Vector" value={stats.topAttack} icon={Zap} colorHex="#8b5cf6" />
            <StatCard title="Threat Level" value={stats.threatLevel} icon={AlertTriangle} colorHex={stats.threatLevel === 'CRITICAL' ? '#ef4444' : '#f59e0b'} />
        </div>
    );
};

export default StatsCards;
