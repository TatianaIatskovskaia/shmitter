export const OPEN_MODAL_WINDOW = 'OPEN_MODAL_WINDOW';
export const CLOSE_MODAL = 'CLOSE_NODAL';
export const SET_MODAL_WINDOW = 'SET_MODAL_WINDOW';

export const openModal = (e, name) => ({
    type: OPEN_MODAL_WINDOW,
    payload: {
        x: e.pageX,
        y: e.pageY,
        tempName: name
    }
});

export const closeModal = () => ({
    type: CLOSE_MODAL,
});

export const updateTempName = (newName) => ({
    type: SET_MODAL_WINDOW,
    payload: newName
});