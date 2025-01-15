import { combineReducers, configureStore } from '@reduxjs/toolkit';
import themeConfigSlice from '@/store/themeConfigSlice';
import menuSlice from './menuSlice';

const rootReducer = combineReducers({
    themeConfig: themeConfigSlice,
    menu: menuSlice,
});

export default configureStore({
    reducer: rootReducer,
});

export type IRootState = ReturnType<typeof rootReducer>;
