import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '@/store/slices/counter-slice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
