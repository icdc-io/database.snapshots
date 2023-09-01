export const SNAPSHOTS_FETCH = "SNAPSHOTS_FETCH";
export const SNAPSHOTS_RESTORE = "SNAPSHOTS_RESTORE";

export const snapshotsUrl = () => "snapshots";
export const snapshotsRestoreUrl = (snap_id) => `snapshots/${snap_id}/restore`;

export const notificationMessages = {
  en: {
    sucEditNotif: "Changes saved",
    errNotif: "An error has occurred",
    sucDeleteNotif: "Deletion completed.",
    errDeleteNotif: "Deletion failed.",
    sucInstallNotif: "Installation completed.",
    errInstallNotif: "Installation failed.",
    sucUpdateNotif: "Update completed.",
    errUpdateNotif: "Update failed.",
    sucDowngradeNotif: "Downgrade completed.",
    errDowngradeNotif: "Downgrade failed.",
    sucReleaseNotif: "Release completed.",
    errReleaseNotif: "Release failed",
  },
  ru: {
    sucEditNotif: "Изменения сохранены",
    errNotif: "Произошла ошибка",
    sucDeleteNotif: "Удаление завершено.",
    errDeleteNotif: "Удаление не удалось.",
    sucInstallNotif: "Установка завершена.",
    errInstallNotif: "Установка не удалась",
    sucUpdateNotif: "Обновление завершено.",
    errUpdateNotif: "Обновление не удалось.",
    sucDowngradeNotif: "Откат завершен.",
    errDowngradeNotif: "Откат не удался.",
    sucReleaseNotif: "Release completed.",
    errReleaseNotif: "Release failed",
  },
};
