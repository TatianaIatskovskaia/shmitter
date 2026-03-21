import {CHANGE_STATS} from "../actions/statsActions.js";

const initialState = {
        followers: 0,
        followings: 0
}

export const statsReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHANGE_STATS: {
            const { statsType, sum } = action.payload;
            const res = state[statsType] + sum;
            return {...state, [statsType]: res < 0 ? 0 : res};
        }
        default:
            return state;
    }
};