import { createData, fetchData } from "container/Api";
import _ from "lodash";
import { toast } from "sonner";
import * as ActionTypes from "./AppConstants";

const notificationOptions = { position: "top-right" };

export const errorNotification = (key) => {
  toast.error(
    ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][
      key
    ],
    notificationOptions,
  );
};

export const successNotification = (key) =>
  toast.success(
    ActionTypes.notificationMessages[localStorage.getItem("icdc-lang") || "en"][
      key
    ],
    notificationOptions,
  );

export const infoNotification = (msg) => toast.info(msg, notificationOptions);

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
