import React, { useState, useEffect, useCallback } from 'react';
import { Shield, Activity, Wifi, Download, Maximize, Minimize, Clock, Pause, Play } from 'lucide-react';
import axios from 'axios';

const Navbar = ({ mode, setMode, attacks, paused, setPaused }) => {
    const [time, setTime] = useState(new Date());
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const onFSChange = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', onFSChange);
        return () => document.removeEventListener('fullscreenchange', onFSChange);
    }, []);

    const toggleMode = async () => {
        const newMode = mode === 'demo' ? 'live' : 'demo';
        try {
            await axios.post('http://localhost:3000/api/mode', { newMode });
            setMode(newMode);
        } catch (err) {
            console.error('Failed to switch mode', err);
        }
    };

    const handleExportCSV = useCallback(() => {
        if (!attacks || attacks.length === 0) return;
        const headers = ['id', 'timestamp', 'sourceCountry', 'targetCountry', 'attackType', 'severity', 'sourceIP', 'targetIP'];
        const rows = attacks.map(a =>
            headers.map(h => JSON.stringify(a[h] ?? '')).join(',')
        );
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cyberscope_attacks_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }, [attacks]);

    const handleFullscreen = useCallback(() => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
        } else {
            document.exitFullscreen().catch(() => { });
        }
    }, []);

    const formattedTime = time.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

    return (
        <nav className="glass-panel rounded-none border-t-0 border-x-0 border-b border-panelBorder flex justify-between items-center bg-background/80 px-4 py-3 z-50 sticky top-0">

            {/* Brand & Logo */}
            <div className="flex items-center gap-3">
                <Shield className="text-primary w-8 h-8" />
                <div className="flex flex-col">
                    <h1 className="text-xl font-mono font-bold tracking-widest text-white glow-text">
                        CYBERSCOPE
                    </h1>
                    <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
                        Global Threat Intel
                    </span>
                </div>
            </div>

            {/* Middle: System Status & Clock */}
            <div className="hidden lg:flex items-center gap-6">
                <div className="flex items-center gap-2 bg-gray-900/50 px-4 py-1.5 rounded border border-gray-800">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm font-mono tracking-wider text-gray-200">{formattedTime}</span>
                </div>

                <div className="flex items-center gap-2 bg-gray-900/50 px-4 py-1.5 rounded border border-gray-800">
                    <Activity className="text-success w-4 h-4 animate-pulse" />
                    <span className="text-sm font-mono tracking-wider text-success">SYSTEM ONLINE</span>
                </div>

                <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-gray-500 font-mono tracking-wider">TOTAL INGESTED</span>
                    <span className="text-sm font-mono font-bold text-white glow-text">{attacks.length} events</span>
                </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
                {/* Pause / Resume */}
                <button
                    onClick={() => setPaused(p => !p)}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-panelBorder rounded hover:bg-white/5 transition-colors group font-mono text-xs"
                    title={paused ? 'Resume Stream' : 'Pause Stream'}
                >
                    {paused ? (
                        <><Play className="w-3.5 h-3.5 text-green-400 group-hover:text-white" /> <span className="hidden sm:inline text-green-400 group-hover:text-white">RESUME</span></>
                    ) : (
                        <><Pause className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" /> <span className="hidden sm:inline text-gray-400 group-hover:text-white">PAUSE</span></>
                    )}
                </button>

                {/* Export CSV */}
                <button
                    onClick={handleExportCSV}
                    className="p-2 border border-panelBorder rounded hover:bg-white/5 transition-colors group"
                    title="Export CSV"
                >
                    <Download className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </button>

                {/* Fullscreen */}
                <button
                    onClick={handleFullscreen}
                    className="p-2 border border-panelBorder rounded hover:bg-white/5 transition-colors group"
                    title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                >
                    {isFullscreen
                        ? <Minimize className="w-4 h-4 text-gray-400 group-hover:text-white" />
                        : <Maximize className="w-4 h-4 text-gray-400 group-hover:text-white" />
                    }
                </button>

                {/* Mode Toggle */}
                <button
                    onClick={toggleMode}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded font-mono text-sm tracking-wider transition-all border ${mode === 'demo'
                        ? 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20 hover:border-primary/50 glow-text'
                        : 'bg-critical/10 text-critical border-critical/30 hover:bg-critical/20 hover:border-critical/50 glow-text-critical'
                        }`}
                >
                    <Wifi className="w-4 h-4" />
                    <span className="hidden sm:inline">{mode === 'demo' ? 'DEMO MODE' : 'LIVE API MODE'}</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
