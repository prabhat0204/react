import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SomeComponent = () => {
  const [responseData, setResponseData] = useState<{ name: string } | null>(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get('/api/some-endpoint');
      setResponseData(response.data);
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