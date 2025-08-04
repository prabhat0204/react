import React, { useState, useEffect } from 'react';
import handler from '../network/handler';

const SomeComponent = () => {
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    const req = {
      body: { key: 'value' },
      headers: { 'Content-Type': 'application/json' },
      method: 'POST',
      url: '/api/some-endpoint',
    };

    const res = {
      status: function (code) {
        this.statusCode = code;
        return this;
      },
      json: function (data) {
        if (data) {
          this.responseBody = data;
          setResponseData(data);
        } else {
          setError('No data provided');
        }
      },
    };

    try {
      await handler(req, res);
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
      {responseData && <div>{JSON.stringify(responseData)}</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
};

export default SomeComponent;