import React, { useState, useEffect } from 'react';
import axios from 'axios';

const SomeComponent = () => {
  const [data, setData] = useState<{ name: string } | null>(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get('/api/some-endpoint');
      setData(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <button onClick={fetchData}>Send Request</button>
      {data && <div>{data.name}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default SomeComponent;