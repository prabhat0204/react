import React, { useEffect } from 'react';
import express from 'express';
import { handler } from '../network/handler';

const App = () => {
  const app = express();

  app.get('/api/handler', handler);

  useEffect(() => {
    app.listen(3000, () => {
      console.log('Server is running on http://localhost:3000');
    });
  }, []);

  return (
    <div>
      <h1>Welcome to the App</h1>
    </div>
  );
};

export default App;