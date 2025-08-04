import React, { useState } from 'react';

const App = () => {
  const [responseData, setResponseData] = useState<{ name: string } | null>(null);

  const fetchData = async () => {
    try {
      const response = await fetch('your-endpoint-url');
      const data = await response.json();
      setResponseData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div>
      <h1>Data Fetching Example</h1>
      <FetchButton onClick={fetchData} />
      {responseData && <p>Name: {responseData.name}</p>}
    </div>
  );
};

const FetchButton = ({ onClick }) => {
  return <button onClick={onClick}>Fetch Data</button>;
};

export default App;