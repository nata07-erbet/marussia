import {  configureStore } from '@reduxjs/toolkit';
import { authApi } from '../services/auth-api';
import { favoritesApi } from '../services/favorites-api';
import { movieApi } from '../services/movie-api';
import { userApi } from '../services/user-api';
import { authReducer}  from '../store/slices/auth-slice';


const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [favoritesApi.reducerPath]: favoritesApi.reducer,
    [movieApi.reducerPath]: movieApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    auth: authReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, favoritesApi.middleware, movieApi.middleware, userApi.middleware)
});

export type TRootStore = ReturnType<typeof store.getState> //текущее состояние
export type TAppStore = typeof store; // тип всего стора
export type TAppDispatch = TAppStore['dispatch'];
export { store };
