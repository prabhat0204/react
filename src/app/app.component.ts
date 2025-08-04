import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import appRoutes from './app.routes';

class AppComponent extends React.Component {
  render() {
    return (
      <Router>
        {appRoutes}
      </Router>
    );
  }
}

export default AppComponent;