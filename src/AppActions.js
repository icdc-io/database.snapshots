import * as ActionTypes from './AppConstants';
import { fetchData, deleteData, createData, updateData } from 'container/Api';
import cogoToast from 'cogo-toast';
import _ from 'lodash'

const notificationOptions = { position: 'top-right' };

export const errorNotification = (key) => {
    cogoToast.error(ActionTypes.notificationMessages[localStorage.getItem('icdc-lang') || 'en'][key], notificationOptions);
};

export const successNotification = (key) =>
    cogoToast.success(ActionTypes.notificationMessages[localStorage.getItem('icdc-lang') || 'en'][key], notificationOptions);

export const infoNotification = (msg) =>
    cogoToast.info(msg, notificationOptions);
