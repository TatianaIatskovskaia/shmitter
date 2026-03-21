import {CLOSE_MODAL, OPEN_MODAL_WINDOW, SET_MODAL_WINDOW} from "../actions/modalWindowActions.js";

const initialState = {
    isVisible: false,
    x: 0,
    y: 0,
    tempName: ""
};

export const modalWindowReducer = (state = initialState, action) => {
    switch (action.type) {
        case OPEN_MODAL_WINDOW: {
            const {x, y, tempName} = action.payload;
            return {...state, isVisible: true, x, y, tempName};
        }
        case CLOSE_MODAL: {
            return {...state, isVisible: false};
        }
        case SET_MODAL_WINDOW: {
            const newName = action.payload;
            return {...state, tempName: newName};
        }
        default:
            return state;
    }
};