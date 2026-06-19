import React, { useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend
} from 'recharts';
import { BarChart2, PieChart as PieIcon, TrendingUp } from 'lucide-react';

const SEVERITY_COLORS = {
    Critical: '#ef4444',
    High: '#f59e0b',
    Medium: '#eab308',
    Low: '#10b981',
};

const BAR_COLORS = ['#00f2fe', '#4facfe', '#a855f7', '#f59e0b', '#10b981', '#ef4444'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-lg shadow-xl text-xs font-mono">
                {label && <p className="text-gray-400 mb-1">{label}</p>}
                {payload.map((p, i) => (
                    <p key={i} style={{ color: p.color || p.fill }}>{p.name}: <span className="text-white font-bold">{p.value}</span></p>
                ))}
            </div>
        );
    }
    return null;
};

const Charts = ({ attacks }) => {
    const { typeData, severityData, timelineData } = useMemo(() => {
        // Attack Types Bar Chart Data
        const typesCount = {};
        attacks.forEach(a => {
            typesCount[a.attackType] = (typesCount[a.attackType] || 0) + 1;
        });
        const typeData = Object.entries(typesCount)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 6);

        // Severity Pie Data
        const severityCount = { Critical: 0, High: 0, Medium: 0, Low: 0 };
        attacks.forEach(a => {
            if (severityCount[a.severity] !== undefined) severityCount[a.severity]++;
        });
        const severityData = Object.entries(severityCount)
            .map(([name, value]) => ({ name, value }))
            .filter(d => d.value > 0);

        // Time-series: last 12 attacks bucketed by minute
        const buckets = {};
        const now = Date.now();
        for (let i = 11; i >= 0; i--) {
            const label = `-${i}m`;
            buckets[label] = { time: label, Critical: 0, High: 0, Medium: 0, Low: 0 };
        }
        attacks.slice(0, 120).forEach(a => {
            const ageMin = Math.floor((now - new Date(a.timestamp).getTime()) / 60000);
            const key = `-${Math.min(ageMin, 11)}m`;
            if (buckets[key] && buckets[key][a.severity] !== undefined) {
                buckets[key][a.severity]++;
            }
        });
        const timelineData = Object.values(buckets).reverse();

        return { typeData, severityData, timelineData };
    }, [attacks]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Attack Types Bar */}
            <div className="glass-panel p-4 flex flex-col h-56">
                <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                    <BarChart2 className="w-4 h-4 text-blue-400" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">Top Attack Vectors</h3>
                </div>
                <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={typeData} layout="vertical" margin={{ top: 0, right: 10, left: 48, bottom: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis
                                dataKey="name"
                                type="category"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 10, fontFamily: 'monospace' }}
                                width={48}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                {typeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Severity Donut */}
            <div className="glass-panel p-4 flex flex-col h-56">
                <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                    <PieIcon className="w-4 h-4 text-purple-400" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">Severity Distribution</h3>
                </div>
                <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={severityData}
                                cx="40%"
                                cy="50%"
                                innerRadius={48}
                                outerRadius={72}
                                paddingAngle={4}
                                dataKey="value"
                            >
                                {severityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[entry.name] || '#4facfe'} stroke="transparent" />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend
                                layout="vertical"
                                align="right"
                                verticalAlign="middle"
                                iconType="circle"
                                iconSize={8}
                                formatter={(value, entry) => (
                                    <span style={{ color: entry.color, fontSize: '10px', fontFamily: 'monospace' }}>{value}</span>
                                )}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Timeline Line Chart */}
            <div className="glass-panel p-4 flex flex-col h-56">
                <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400">Attack Timeline (12m)</h3>
                </div>
                <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={timelineData} margin={{ top: 4, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                            <XAxis
                                dataKey="time"
                                tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Line type="monotone" dataKey="Critical" stroke="#ef4444" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="High" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
                            <Line type="monotone" dataKey="Medium" stroke="#eab308" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
                            <Line type="monotone" dataKey="Low" stroke="#10b981" strokeWidth={1} dot={false} strokeDasharray="2 4" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Charts;
