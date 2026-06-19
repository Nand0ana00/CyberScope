import React, { useMemo, useState } from 'react';
import { ComposableMap, Geographies, Geography, Line, Marker, ZoomableGroup } from "react-simple-maps";
import { getCountryCoordinates } from '../data/countries';
import { motion } from 'framer-motion';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const getSeverityColor = (severity) => {
    switch (severity) {
        case 'Critical': return '#ef4444'; // Red
        case 'High': return '#f59e0b'; // Orange
        case 'Medium': return '#eab308'; // Yellow
        case 'Low': return '#10b981'; // Green
        default: return '#3b82f6';
    }
};

const WorldMap = ({ attacks, onCountryClick }) => {
    const activeAttacks = useMemo(() => attacks.slice(0, 30), [attacks]);

    const [position, setPosition] = useState({ coordinates: [0, 20], zoom: 1 });

    const handleZoomIn = () => {
        if (position.zoom >= 4) return;
        setPosition(pos => ({ ...pos, zoom: pos.zoom * 1.5 }));
    };

    const handleZoomOut = () => {
        if (position.zoom <= 1) return;
        setPosition(pos => ({ ...pos, zoom: pos.zoom / 1.5 }));
    };

    const handleMoveEnd = (position) => {
        setPosition(position);
    };

    // Heatmap calculations
    const countryCounts = useMemo(() => {
        const counts = {};
        attacks.forEach(a => {
            counts[a.targetCountry] = (counts[a.targetCountry] || 0) + 1;
        });
        return counts;
    }, [attacks]);

    const getCountryFill = (countryName) => {
        const count = countryCounts[countryName] || 0;
        if (count > 15) return "rgba(239, 68, 68, 0.4)"; // Red
        if (count > 5) return "rgba(245, 158, 11, 0.4)"; // Orange
        if (count > 1) return "rgba(234, 179, 8, 0.3)";  // Yellow
        if (count === 1) return "rgba(16, 185, 129, 0.3)"; // Green
        return "#0b1528"; // Base SOC dark blue
    };

    return (
        <div className="glass-panel w-full h-full relative group overflow-hidden border-primary/20">

            {/* Absolute Overlays */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-1 pointer-events-none">
                <span className="text-xs font-mono text-gray-400 tracking-widest pl-2 border-l-2 border-primary">
                    GLOBAL THREAT MAP
                </span>
                <span className="text-[10px] text-cyan animate-pulse">● LIVE TELEMETRY</span>
            </div>

            <div className="absolute bottom-4 right-4 z-10 flex flex-col gap-2">
                <button className="p-2 bg-slate-900/80 border border-slate-700 rounded hover:bg-slate-800 text-gray-400 hover:text-white transition-colors" onClick={handleZoomIn}>
                    <ZoomIn className="w-4 h-4" />
                </button>
                <button className="p-2 bg-slate-900/80 border border-slate-700 rounded hover:bg-slate-800 text-gray-400 hover:text-white transition-colors" onClick={handleZoomOut}>
                    <ZoomOut className="w-4 h-4" />
                </button>
                <button className="p-2 bg-slate-900/80 border border-slate-700 rounded hover:bg-slate-800 text-gray-400 hover:text-white transition-colors" title="Fullscreen">
                    <Maximize2 className="w-4 h-4" />
                </button>
            </div>

            {/* Map Content */}
            <ComposableMap
                projectionConfig={{ scale: 160 }}
                className="w-full h-full bg-transparent"
                width={800}
                height={400}
            >
                <ZoomableGroup
                    zoom={position.zoom}
                    center={position.coordinates}
                    onMoveEnd={handleMoveEnd}
                >
                    <Geographies geography={geoUrl}>
                        {({ geographies }) =>
                            geographies.map((geo) => (
                                <Geography
                                    key={geo.rsmKey}
                                    geography={geo}
                                    onClick={() => onCountryClick(geo.properties.name)}
                                    style={{
                                        default: {
                                            fill: getCountryFill(geo.properties.name),
                                            stroke: "rgba(59, 130, 246, 0.4)",
                                            strokeWidth: 0.5,
                                            outline: "none"
                                        },
                                        hover: {
                                            fill: "rgba(59, 130, 246, 0.6)",
                                            stroke: "#3b82f6",
                                            strokeWidth: 1,
                                            outline: "none",
                                            cursor: "pointer"
                                        },
                                        pressed: { fill: "#0b1528", outline: "none" },
                                    }}
                                />
                            ))
                        }
                    </Geographies>

                    {/* Active attacks (particles, lines, markers) */}
                    {activeAttacks.map((attack) => {
                        const sourceCoords = getCountryCoordinates(attack.sourceCountry);
                        const targetCoords = getCountryCoordinates(attack.targetCountry);
                        const color = getSeverityColor(attack.severity);

                        if (!sourceCoords || !targetCoords || sourceCoords[0] === 0) return null;

                        return (
                            <g key={attack.id}>
                                {/* Attack Line */}
                                <Line
                                    from={sourceCoords}
                                    to={targetCoords}
                                    stroke={color}
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    className="opacity-40"
                                    style={{ filter: `drop-shadow(0px 0px 4px ${color})` }}
                                />

                                {/* Source Marker */}
                                <Marker coordinates={sourceCoords}>
                                    <circle r={2} fill="#3b82f6" />
                                </Marker>

                                {/* Target Marker with Pulse */}
                                <Marker coordinates={targetCoords}>
                                    <motion.circle
                                        r={3}
                                        fill={color}
                                        initial={{ scale: 0, opacity: 1 }}
                                        animate={{ scale: [1, 3, 1], opacity: [1, 0, 1] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    />
                                </Marker>
                            </g>
                        );
                    })}
                </ZoomableGroup>
            </ComposableMap>
        </div>
    );
};

export default WorldMap;
