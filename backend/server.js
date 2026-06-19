const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Attack generation logic
const CA_TYPES = [
    "DDoS", "Brute Force", "Malware", "Phishing",
    "Ransomware", "SQL Injection", "XSS", "Credential Stuffing"
];
const CA_SEVERITIES = ["Low", "Medium", "High", "Critical"];

// ISO country codes or names (using names for simplicity based on the prompt)
const CA_COUNTRIES = [
    "United States", "China", "Russia", "Brazil", "India",
    "Germany", "Japan", "United Kingdom", "France", "South Korea",
    "Iran", "North Korea", "Canada", "Australia", "Ukraine"
];

let mode = "demo"; // 'demo' or 'live'

const generateAttackId = () => `attack_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generateDemoAttack = () => {
    const source = getRandomElement(CA_COUNTRIES);
    let target = getRandomElement(CA_COUNTRIES);
    while (target === source) {
        target = getRandomElement(CA_COUNTRIES);
    }

    return {
        id: generateAttackId(),
        timestamp: new Date().toISOString(),
        sourceCountry: source,
        targetCountry: target,
        attackType: getRandomElement(CA_TYPES),
        severity: getRandomElement(CA_SEVERITIES),
        sourceIP: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`, // Placeholder
        targetIP: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`     // Placeholder
    };
};

app.get('/api/mode', (req, res) => {
    res.json({ mode });
});

app.post('/api/mode', (req, res) => {
    const { newMode } = req.body;
    if (newMode === 'demo' || newMode === 'live') {
        mode = newMode;
        res.json({ success: true, mode });
    } else {
        res.status(400).json({ error: 'Invalid mode' });
    }
});

// SSE endpoint to send attacks continuously
app.get('/api/attacks/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendAttack = () => {
        let attack;
        if (mode === 'demo') {
            attack = generateDemoAttack();
        } else {
            // LIVE THREAT MODE stub
            // Ideally, here we would fetch from AbuseIPDB, AlienVault OTX, or GreyNoise.
            // For now, if no API keys, fall back to demo mode data but tag it.
            attack = generateDemoAttack();
            attack.isLiveFallback = true;
        }
        res.write(`data: ${JSON.stringify(attack)}\n\n`);
    };

    // Send first attack immediately
    sendAttack();

    // Send subsequent attacks randomly every 2-5 seconds
    let timeoutId;
    const scheduleNext = () => {
        const delay = Math.floor(Math.random() * 3000) + 2000; // 2s to 5s
        timeoutId = setTimeout(() => {
            sendAttack();
            scheduleNext();
        }, delay);
    };

    scheduleNext();

    req.on('close', () => {
        clearTimeout(timeoutId);
        res.end();
    });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
