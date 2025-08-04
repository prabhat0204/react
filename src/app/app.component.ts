import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import appRoutes from './app.routes';

class AppComponent extends React.Component {
  render() {
    return (
      <Router>
        <Switch>
          {appRoutes.map((route, index) => (
            <Route key={index} path={route.path} component={route.component} />
          ))}
        </Switch>
      </Router>
    );
  }
}

export default AppComponent;