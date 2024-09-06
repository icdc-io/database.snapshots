import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Loader, Segment } from "semantic-ui-react";
import { SnapshotsStore } from "./AppReducer";
import SnapshotsContent from "./components/snapshotsContent";

const Overview = () => {
  return (
    <Segment style={{ minHeight: 792 }}>
      <Routes>
        <Route exact path={"/"} Component={SnapshotsContent} />
        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </Segment>
  );
};

const Snapshots = ({ store }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    store.injectReducer("SnapshotsStore", SnapshotsStore);
    setIsLoaded(true);
  }, []);

  return isLoaded ? <Overview /> : <Loader active inline="centered" />;
};

export default Snapshots;
