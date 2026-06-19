/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#020617', // Main SOC background
                panel: 'rgba(15,23,42,0.8)', // Cards background
                panelBorder: 'rgba(59,130,246,0.2)',
                primary: '#3b82f6', // Neon accents
                success: '#10b981', // Low
                warning: '#f59e0b', // Medium/High
                critical: '#ef4444', // Critical
            },
            fontFamily: {
                sans: ['Inter', 'Roboto', 'sans-serif'],
                mono: ['Fira Code', 'Courier New', 'monospace'],
            },
            animation: {
                'grid-scroll': 'grid-scroll 20s linear infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                'grid-scroll': {
                    '0%': { transform: 'translateY(0)' },
                    '100%': { transform: 'translateY(50px)' }, // Should match grid background size
                }
            }
        },
    },
    plugins: [],
}
