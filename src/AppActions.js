import { createData, fetchData } from "container/Api";
import _ from "lodash";
import * as ActionTypes from "./AppConstants";

export const fetchSnapshots = () => ({
	type: ActionTypes.SNAPSHOTS_FETCH,
	payload: fetchData(ActionTypes.snapshotsUrl()).then((response) => response),
});

export const restoreSnapshots = (snap_id) => ({
	type: ActionTypes.SNAPSHOTS_RESTORE,
	payload: createData(ActionTypes.snapshotsRestoreUrl(snap_id)).then(
		(response) => response,
	),
});
