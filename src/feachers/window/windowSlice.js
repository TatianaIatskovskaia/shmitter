import {createSlice} from "@reduxjs/toolkit";

const windowSlice = createSlice({
    name: 'window',
    initialState: {
        isVisible: false,
        x: 0,
        y: 0,
        tempName: ""
    },
    reducers: {
        openModal: (state, action) => {
            const { x, y, tempName } = action.payload
            state.isVisible = true;
            state.x = x;
            state.y = y;
            state.tempName = tempName;
        },
        closeModal: (state) => {state.isVisible = false},
        updateTempName: (state, action) => {
            state.tempName = action.payload}
    }
})

export default windowSlice.reducer;
export const {openModal, closeModal, updateTempName} = windowSlice.actions;