import React from 'react';
import { X, ShieldAlert, Cpu, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const THREAT_DATA = {
    "DDoS": {
        description: "Distributed Denial of Service attacks overwhelm a target with massive traffic volumes. Primary risk is service downtime and resource exhaustion, potentially costing thousands per minute.",
        mitigations: ["Deploy rate limiting & traffic filtering", "Enable CDN / anycast routing", "Configure auto-scaling", "Activate DDoS scrubbing service"]
    },
    "Malware": {
        description: "Malicious software designed to damage systems, steal data, or establish persistent access. Often delivered via phishing or drive-by downloads.",
        mitigations: ["Isolate infected hosts immediately", "Run full endpoint scan", "Rotate all credentials on affected systems", "Review recent email/download logs"]
    },
    "Phishing": {
        description: "Social engineering attack impersonating trusted entities to harvest credentials or deploy payloads via deceptive links or attachments.",
        mitigations: ["Block sender domain at mail gateway", "Force MFA for all affected accounts", "Alert users with awareness notification", "Review recent login activity"]
    },
    "Ransomware": {
        description: "Encrypts victim's files and demands payment for decryption keys. Can spread laterally across networks causing widespread damage.",
        mitigations: ["Immediately isolate affected systems", "Restore from clean offline backups", "Do NOT pay ransom", "Engage incident response team"]
    },
    "SQL Injection": {
        description: "Code injection via unsanitized database inputs allowing attackers to read, modify, or delete data and potentially execute system commands.",
        mitigations: ["Audit & sanitize all DB inputs", "Use parameterized queries", "Restrict DB user permissions", "Review Web Application Firewall logs"]
    },
    "XSS": {
        description: "Cross-Site Scripting injects malicious client-side scripts into pages, enabling session hijacking, credential theft, and malicious redirects.",
        mitigations: ["Implement Content Security Policy", "Sanitize all output data", "Use HTTPOnly & Secure cookie flags", "Review affected endpoints"]
    },
    "Brute Force": {
        description: "Automated credential stuffing or dictionary attacks guess passwords across many combinations until gaining unauthorized access.",
        mitigations: ["Enable account lockout after N attempts", "Enforce MFA immediately", "Block attacking IP ranges", "Review successful logins from suspicious IPs"]
    },
    "Credential Stuffing": {
        description: "Uses previously breached username/password pairs to gain unauthorized access. Highly effective due to widespread password reuse.",
        mitigations: ["Force password reset for affected accounts", "Enforce MFA across all accounts", "Check HaveIBeenPwned for exposed credentials", "Enable login anomaly detection"]
    }
};

const getAIData = (attackType) => {
    return THREAT_DATA[attackType] || {
        description: "Unknown automated anomaly detected. Full payload analysis in progress. Recommend immediate isolation and forensic investigation.",
        mitigations: ["Isolate affected system", "Capture network traffic for analysis", "Escalate to Tier 2 analyst", "Monitor for lateral movement"]
    };
};

const SEVERITY_COLOR = {
    Critical: 'text-red-400',
    High: 'text-orange-400',
    Medium: 'text-yellow-400',
    Low: 'text-green-400',
};

const AIThreatPanel = ({ attack, onClose }) => {
    if (!attack) return null;
    const aiData = getAIData(attack.attackType);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                onClick={(e) => e.target === e.currentTarget && onClose()}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="glass-panel max-w-lg w-full relative border-blue-500/30"
                    style={{ background: 'rgba(2, 6, 23, 0.97)' }}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-2 mb-5 text-blue-400">
                        <Cpu className="w-6 h-6 animate-pulse" />
                        <h2 className="text-lg font-bold font-mono tracking-widest">AI THREAT ANALYSIS</h2>
                    </div>

                    <div className="space-y-4 font-mono text-sm">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-black/40 p-3 rounded-lg border border-slate-800">
                                <span className="text-gray-500 block mb-1 text-xs uppercase tracking-wider">Attack Type</span>
                                <span className="text-white font-bold">{attack.attackType}</span>
                            </div>
                            <div className="bg-black/40 p-3 rounded-lg border border-slate-800">
                                <span className="text-gray-500 block mb-1 text-xs uppercase tracking-wider">Severity</span>
                                <span className={`font-bold ${SEVERITY_COLOR[attack.severity] || 'text-gray-300'}`}>{attack.severity}</span>
                            </div>
                            <div className="bg-black/40 p-3 rounded-lg border border-slate-800">
                                <span className="text-gray-500 block mb-1 text-xs uppercase tracking-wider">Source</span>
                                <span className="text-blue-400">{attack.sourceCountry}</span>
                                <div className="text-[10px] text-gray-600 mt-1">{attack.sourceIP}</div>
                            </div>
                            <div className="bg-black/40 p-3 rounded-lg border border-slate-800">
                                <span className="text-gray-500 block mb-1 text-xs uppercase tracking-wider">Target</span>
                                <span className="text-red-400">{attack.targetCountry}</span>
                                <div className="text-[10px] text-gray-600 mt-1">{attack.targetIP}</div>
                            </div>
                        </div>

                        {/* AI Diagnostic */}
                        <div className="bg-blue-900/10 border border-blue-500/25 p-4 rounded-xl">
                            <div className="flex items-center gap-2 mb-2 text-cyan-400">
                                <ShieldAlert className="w-4 h-4" />
                                <span className="font-bold tracking-wider text-xs uppercase">AI Diagnostic</span>
                            </div>
                            <p className="text-gray-300 leading-relaxed font-sans text-sm">
                                {aiData.description}
                            </p>
                        </div>

                        {/* Mitigation Steps */}
                        <div className="bg-green-900/10 border border-green-500/25 p-4 rounded-xl">
                            <div className="flex items-center gap-2 mb-3 text-green-400">
                                <Shield className="w-4 h-4" />
                                <span className="font-bold tracking-wider text-xs uppercase">Recommended Mitigations</span>
                            </div>
                            <ul className="space-y-1.5">
                                {aiData.mitigations.map((m, i) => (
                                    <li key={i} className="flex items-start gap-2 text-xs font-sans text-gray-300">
                                        <span className="text-green-500 font-mono mt-0.5">{String(i + 1).padStart(2, '0')}.</span>
                                        {m}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-right text-[10px] text-gray-600">
                            ID: {attack.id} &nbsp;|&nbsp; {new Date(attack.timestamp).toLocaleString()}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AIThreatPanel;
