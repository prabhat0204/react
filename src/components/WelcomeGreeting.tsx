package components;

import React, { useState, useEffect } from 'react';
import { getGreeting } from '../utils/timeUtils';

const WelcomeGreeting: React.FC = () => {
    const [currentTime, setCurrentTime] = useState<string>('');
    const [greeting, setGreeting] = useState<string>('');

    useEffect(() => {
        const date = new Date();
        const hours = date.getHours();
        setCurrentTime(date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
        setGreeting(getGreeting(hours));
    }, []);

    return (
        <div style={{ backgroundColor: 'white', width: '100%', height: 'auto', padding: '20px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'black', margin: '20px 0' }}>Welcome to My PHP Page</h1>
            <p style={{ fontSize: '18px', color: 'darkgray', margin: '10px 0' }}>Current Time: {currentTime}</p>
            <p style={{ fontSize: '18px', color: 'darkgray', margin: '10px 0' }}>{greeting}</p>
        </div>
    );
};

export default WelcomeGreeting;