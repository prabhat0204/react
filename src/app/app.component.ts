import React from 'react';
import { BrowserRouter as Router, Outlet } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Outlet />
    </Router>
  );
};

export default App;