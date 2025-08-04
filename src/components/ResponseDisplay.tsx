import React from 'react';

interface ResponseDisplayProps {
  responseData: { name?: string } | null;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ responseData }) => {
  return (
    <div>
      {responseData ? (
        <p>{responseData.name}</p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
};

export default ResponseDisplay;