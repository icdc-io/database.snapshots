export const SNAPSHOTS_FETCH = "SNAPSHOTS_FETCH";
export const SNAPSHOTS_RESTORE = "SNAPSHOTS_RESTORE";

export const snapshotsUrl = () => "/api/database/v1/snapshots";
export const snapshotsRestoreUrl = (snap_id) =>
  `/api/database/v1/snapshots/${snap_id}/restore`;

export const notificationMessages = {
  en: {
    sucEditNotif: "Changes saved",
    errNotif: "An error has occurred",
  },
  ru: {
    sucEditNotif: "Изменения сохранены",
    errNotif: "Произошла ошибка",
  },
};
