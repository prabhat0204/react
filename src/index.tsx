import React from 'react';
import ReactDOM from 'react-dom';
import App from '/src/components/App.tsx';
import './main';
import express from 'express';

const server = express();
server.listen(3000, () => {
  console.log('Express server is running on port 3000');
});

ReactDOM.render(<App />, document.getElementById('root'));