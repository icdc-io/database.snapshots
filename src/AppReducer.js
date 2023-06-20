/* eslint camelcase: 0 */
import * as ActionTypes from './AppConstants';
import Immutable from 'seamless-immutable';

// eslint-disable-next-line new-cap
const initialState = Immutable({

});

export const SnapshotsStore = (state = initialState, action) => {
    switch (action.type) {

        default:
            return state;
    };
};
