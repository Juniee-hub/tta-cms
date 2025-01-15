// store/menuSlice.tsx
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MenuState {
    updateStatus: string | null;
}

const initialState: MenuState = {
    updateStatus: null,
};

const menuSlice = createSlice({
    name: 'menu',
    initialState,
    reducers: {
        setUpdateStatus: (state, action: PayloadAction<string | null>) => {
            state.updateStatus = action.payload;
        },
    },
});

export const { setUpdateStatus } = menuSlice.actions;
export default menuSlice.reducer;
