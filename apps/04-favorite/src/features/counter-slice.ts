import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Item = {
  id: string;
  title: string;
};

export interface FavoritesState {
  items: Array<{ id: string; title: string }>;
}

const initialState: FavoritesState = {
  items: [],
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Item>) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    remove: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clear: (state) => {
      state.items = [];
    },
  },
});

export const { add, remove, clear } = favoritesSlice.actions;

export default favoritesSlice.reducer;
