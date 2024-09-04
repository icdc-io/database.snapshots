import Immutable from "seamless-immutable";
/* eslint camelcase: 0 */
import * as ActionTypes from "./AppConstants";

// eslint-disable-next-line new-cap
const initialState = Immutable({
  snapshots: [],
  snapshotsFetchStatus: "",
  snapshotsRestoreStatus: "",
});

export const SnapshotsStore = (state = initialState, action) => {
  switch (action.type) {
    case `${ActionTypes.SNAPSHOTS_FETCH}_PENDING`:
      return state.set("snapshotsFetchStatus", "pending");
    case `${ActionTypes.SNAPSHOTS_FETCH}_REJECTED`:
      return state.set("snapshotsFetchStatus", "rejected");
    case `${ActionTypes.SNAPSHOTS_FETCH}_FULFILLED`:
      return Immutable.merge(state, {
        snapshots: action.payload,
        snapshotsFetchStatus: "fulfilled",
      });

    case `${ActionTypes.SNAPSHOTS_RESTORE}_PENDING`:
      return state.set("snapshotsRestoreStatus", "pending");
    case `${ActionTypes.SNAPSHOTS_RESTORE}_REJECTED`:
      return state.set("snapshotsRestoreStatus", "rejected");
    case `${ActionTypes.SNAPSHOTS_RESTORE}_FULFILLED`:
      return Immutable.merge(state, {
        snapshots: state.snapshots.map((el) =>
          el.id === action.payload.id ? action.payload : el,
        ),
        snapshotsRestoreStatus: "fulfilled",
      });

    default:
      return state;
  }
};
