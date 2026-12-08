import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IAuthResult, IProfile } from '../../types/types';
import { access } from 'fs';

interface IAuthState {
  isAuthenticated: boolean;
  userData: IProfile | undefined;
}

const initialState: IAuthState = {
  isAuthenticated: false,
  userData: undefined
};
const AUTH_SLICE_KEY = 'auth';

const authSlice = createSlice({
  name: AUTH_SLICE_KEY,
  initialState,
  reducers: {
    setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setProfileData: (state, action: PayloadAction<IProfile | undefined>) => {
      state.userData = action.payload;
    }
  },
  selectors: {
    selectIsAuthenticated: (state: IAuthState) => state.isAuthenticated,
    selectProfileData: (state: IAuthState) => state.userData
  }
});

export const { setIsAuthenticated, setProfileData } = authSlice.actions;
export const { selectIsAuthenticated, selectProfileData } = authSlice.selectors;
export const authReducer = authSlice.reducer;
