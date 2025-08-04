import React, { useState } from 'react';
import { handler } from '/src/network/handler.ts';

const SomeComponent = () => {
  const [responseData, setResponseData] = useState<{ name: string } | null>(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/some-endpoint');
      if (response.ok) {
        const data = await response.json();
        setResponseData(data);
      } else {
        throw new Error('Network response was not ok');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Send Request</button>
      {responseData && <div>{responseData.name}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default SomeComponent;