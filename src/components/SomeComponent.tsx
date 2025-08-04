import React, { useState, useEffect } from 'react';
import { handler } from '/src/network/handler.ts';

const SomeComponent = () => {
  const [responseData, setResponseData] = useState<{ name: string } | null>(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/hello');
      if (response.ok) {
        const data = await response.json();
        setResponseData(data);
      } else {
        throw new Error('Fetch response was not ok');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const callHandler = async () => {
    const req = { method: 'GET', url: '/api/some-endpoint', headers: { 'Content-Type': 'application/json' } };
    const res = { 
      status: (code: number) => { 
        // Simulate setting status code 
      }, 
      json: (data?: any) => data ? setResponseData(data) : setError('No data provided') 
    };
    await handleResponse(req, res);
  };

  const handleResponse = async (req: { [key: string]: any }, res: { json: (data?: any) => void }) => {
    try {
      const response = await handler(req, res);
      if (response.ok) {
        const data = await response.json();
        setResponseData(data);
      } else {
        throw new Error('Handler response was not ok');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <button onClick={callHandler}>Send Request</button>
      {responseData && <div>{responseData.name}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default SomeComponent;