import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IAuthResult, IProfile } from '../../types/types';
import { access } from 'fs';

interface iAuthState {
  isAuthenticated: boolean;
  userData: IProfile | undefined;
}

const initialStateAuth: iAuthState = {
  isAuthenticated: false,
  userData: undefined
};
const AUTH_SLICE_KEY = 'auth';

const authSlice = createSlice({
  name: AUTH_SLICE_KEY,
  initialState: initialStateAuth,
  reducers: {
    setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setProfileData: (state, action: PayloadAction<IProfile | undefined>) => {
        state.userData = action.payload;
    }
  },
  selectors: {
    selectIsAuthenticated: (state: iAuthState) => state.isAuthenticated,
    selectProfileData: (state: iAuthState) => state.isAuthenticated,

  }
});

export const { setIsAuthenticated, setProfileData } = authSlice.actions;
export const { selectIsAuthenticated,  selectProfileData} = authSlice.selectors;
export const authReducer = authSlice.reducer;
