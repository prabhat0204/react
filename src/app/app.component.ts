import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

class AppComponent extends React.Component {
  render() {
    return (
      <Router>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/about" component={About} />
        </Switch>
      </Router>
    );
  }
}

export default AppComponent;