import ApiButton, { ActionTypes } from "container/ApiButton";
import { snapshotsRestoreUrl, snapshotsUrl } from "../AppConstants";

const SnapshotsApiButton = () => {
	const url = snapshotsUrl();
	const headers = [["x-auth-group", "%ACCOUNT.%ROLE"]];
	const TOKEN = { actionType: ActionTypes.TOKEN };
	const GET = { actionType: ActionTypes.GET, headers, url };
	const CREATE = {
		actionType: ActionTypes.CREATE,
		headers,
		url: snapshotsRestoreUrl(":snapshot_id"),
		body: JSON.stringify({}),
	};

	const actions = [TOKEN, GET, CREATE];

	return <ApiButton actions={actions} />;
};

export default SnapshotsApiButton;
