import * as ActionTypes from "./AppConstants";
import { fetchData, deleteData, createData, updateData } from "container/Api";
import cogoToast from "cogo-toast";
import _ from "lodash";

const notificationOptions = { position: "top-right" };

export const errorNotification = (key) => {
  cogoToast.error(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);
};

export const successNotification = (key) => cogoToast.success(ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][key], notificationOptions);

export const infoNotification = (msg) => cogoToast.info(msg, notificationOptions);

export const fetchSnapshots = () => ({
  type: ActionTypes.SNAPSHOTS_FETCH,
  payload: fetchData(ActionTypes.snapshotsUrl()).then((response) => response),
});

export const restoreSnapshots = (snap_id) => ({
  type: ActionTypes.SNAPSHOTS_RESTORE,
  payload: createData(ActionTypes.snapshotsRestoreUrl(snap_id)).then((response) => response),
});