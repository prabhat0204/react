package components;

import React, { useState, useEffect } from 'react';
import { getGreeting } from '../utils/timeUtils';

const WelcomePage: React.FC = () => {
    const [currentTime, setCurrentTime] = useState<string>('');
    const [greeting, setGreeting] = useState<string>('');

    useEffect(() => {
        const hour = new Date().getHours();
        setCurrentTime(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
        try {
            setGreeting(getGreeting(hour));
        } catch (error) {
            setGreeting('Hello!');
        }
        return () => {};
    }, []);

    return (
        <div style={{ backgroundColor: 'white', width: '100%', height: 'auto', padding: '20px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'black', margin: '20px 0' }}>Welcome to My React Page</h1>
            <p style={{ fontSize: '18px', color: 'darkgray', margin: '10px 0' }}>{currentTime}</p>
            <p style={{ fontSize: '18px', color: 'darkgray', margin: '10px 0' }}>{greeting}</p>
        </div>
    );
};

export default WelcomePage;