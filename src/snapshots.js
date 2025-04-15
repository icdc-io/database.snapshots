import Loader from "container/Loader";
import { Segment } from "container/Segment";
import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SnapshotsStore } from "./AppReducer";
import SnapshotsContent from "./components/snapshotsContent";

const Overview = () => {
	return (
		<Segment style={{ minHeight: 792 }}>
			<Routes>
				<Route path={"/"} Component={SnapshotsContent} />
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

	return isLoaded ? <Overview /> : <Loader />;
};

export default Snapshots;
