import { contactApi } from './contact';
import { favoriteContactReducer } from './favoriteContact';
import { groupContactApi } from './groupContact';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    [contactApi.reducerPath]: contactApi.reducer,
    [groupContactApi.reducerPath]: groupContactApi.reducer,
    favoriteContact: favoriteContactReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(contactApi.middleware, groupContactApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
