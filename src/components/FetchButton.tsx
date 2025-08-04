import React from 'react';

interface FetchButtonProps {
  fetchData: () => void;
}

const FetchButton: React.FC<FetchButtonProps> = ({ fetchData }) => {
  return (
    <button onClick={fetchData}>
      Fetch Data
    </button>
  );
};

export default FetchButton;