import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import WorldMap from '../components/WorldMap';
import AttackFeed from '../components/AttackFeed';
import Charts from '../components/Charts';
import AIThreatPanel from '../components/AIThreatPanel';
import CountryPanel from '../components/CountryPanel';
import useAttackStream from '../services/attackService';

const Dashboard = () => {
    const { attacks, mode, setMode, paused, setPaused } = useAttackStream('http://localhost:3000/api/attacks/stream');

    const [selectedAttack, setSelectedAttack] = useState(null);
    const [selectedCountry, setSelectedCountry] = useState(null);

    const handleAttackClick = (attack) => {
        setSelectedAttack(attack);
    };

    const handleCountryClick = (countryName) => {
        setSelectedCountry(prev => prev === countryName ? null : countryName);
    };

    return (
        <div className="min-h-screen flex flex-col relative w-full">
            {/* Cyber Grid Background */}
            <div className="cyber-grid"></div>
            <div className="matrix-particles"></div>

            <Navbar mode={mode} setMode={setMode} attacks={attacks} paused={paused} setPaused={setPaused} />

            <main className="soc-container flex-1 mt-4 grid gap-4 pb-6">
                {/* Row 1: KPI Cards */}
                <section>
                    <StatsCards attacks={attacks} />
                </section>

                {/* Row 2: Map and Attack Feed */}
                <section className="grid grid-cols-1 xl:grid-cols-4 gap-4" style={{ height: '520px' }}>
                    <div className="xl:col-span-3 h-full">
                        <WorldMap attacks={attacks} onCountryClick={handleCountryClick} />
                    </div>
                    <div className="xl:col-span-1 h-full">
                        <AttackFeed attacks={attacks} onAttackClick={handleAttackClick} />
                    </div>
                </section>

                {/* Row 3: Analytics Charts */}
                <section>
                    <Charts attacks={attacks} />
                </section>
            </main>

            {/* Overlay Panels */}
            <AIThreatPanel attack={selectedAttack} onClose={() => setSelectedAttack(null)} />
            <CountryPanel
                countryName={selectedCountry}
                attacks={attacks}
                onClose={() => setSelectedCountry(null)}
            />
        </div>
    );
};

export default Dashboard;
