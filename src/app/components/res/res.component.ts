import React, { useEffect, useState } from 'react';
import { ApiService } from '../../network/api.service';

const ResComponent = () => {
  const [data, setData] = useState(null);
  const apiService = new ApiService();

  useEffect(() => {
    apiService.getResData().then(response => {
      setData(response);
    });
  }, []);

  return (
    <div>
      {data ? (
        <div>{JSON.stringify(data)}</div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
};

export default ResComponent;