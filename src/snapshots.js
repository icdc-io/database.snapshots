import React, { useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Redirect, Switch, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { SnapshotsStore } from "./AppReducer";
import "./App.scss";
import { Segment } from "semantic-ui-react";

const SnapshotsContent = React.lazy(() => import("./components/snapshotsContent"));

const Snapshots = ({ t, store }) => {
  useEffect(() => {
    store.injectReducer("SnapshotsStore", SnapshotsStore);
  }, []);

  return (
    <Provider store={store}>
      <Segment style={{ minHeight: 792 }}>
        <Router basename={process.env.NODE_ENV === "production" ? "/database" : ""}>
        <Switch>
          <Route exact path={"/snapshots"} render={() => <SnapshotsContent t={t} />} />
          <Redirect to={`/`} />
        </Switch>
        </Router>
      </Segment>
    </Provider>
  );
};

export default Snapshots;
