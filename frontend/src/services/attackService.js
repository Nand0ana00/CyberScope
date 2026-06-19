import { useState, useEffect, useRef } from 'react';

const useAttackStream = (url) => {
    const [attacks, setAttacks] = useState([]);
    const [mode, setMode] = useState('demo');
    const [paused, setPaused] = useState(false);

    const bufferRef = useRef([]);
    const pausedRef = useRef(false);

    // Keep pausedRef in sync with state
    useEffect(() => {
        pausedRef.current = paused;
        // When resuming, flush any buffered attacks
        if (!paused && bufferRef.current.length > 0) {
            const buffered = bufferRef.current;
            bufferRef.current = [];
            setAttacks(prev => {
                const merged = [...buffered, ...prev];
                return merged.slice(0, 100);
            });
        }
    }, [paused]);

    useEffect(() => {
        const eventSource = new EventSource(url);

        eventSource.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (pausedRef.current) {
                // Buffer up to 20 attacks while paused
                bufferRef.current = [data, ...bufferRef.current].slice(0, 20);
            } else {
                setAttacks((prev) => {
                    const newAttacks = [data, ...prev];
                    return newAttacks.slice(0, 100);
                });
            }
        };

        eventSource.onerror = (error) => {
            console.error('EventSource failed:', error);
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }, [url]);

    return { attacks, mode, setMode, paused, setPaused };
};

export default useAttackStream;
