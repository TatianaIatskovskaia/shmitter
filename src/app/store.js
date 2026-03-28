import {configureStore} from "@reduxjs/toolkit";
import stats from "../feachers/stats/statsSlice";
import user from "../feachers/user/userSlice";
import window from "../feachers/window/windowSlice";


export const store = configureStore({
    reducer: {
        stats, user, window
    },
})