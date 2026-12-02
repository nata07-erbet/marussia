import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL, ReqRoutes } from '../const/const';
import {
  IAuthResult,
  IAuthInfo,
  IProfile,
  IRegisterData
} from '../types/types';

const authTypeTag  = 'Auth'

const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: 'include'
  }),
  tagTypes: [authTypeTag],
  endpoints: (builder) => ({
    getLogout: builder.query<IAuthResult, void>({
      query: () => ReqRoutes.AUTH_LOGOUT,
    }),

    postLogin: builder.mutation<IAuthResult, IAuthInfo>({
      query: (credentials) => ({
        url: ReqRoutes.AUTH_LOGIN,
        method: 'POST',
        body: credentials
      }),
      invalidatesTags: [ authTypeTag ]
    }),

    getProfile: builder.query<IProfile, void>({
      query: () => ReqRoutes.PROFILE,
      providesTags: ['Auth']
    }),

    postRegistrationData: builder.mutation<IAuthResult, IRegisterData>({
      query: (data) => ({
        url: ReqRoutes.USER,
        method: 'POST',
        body: data
      })
    })
  })
});

export const {
  useGetLogoutQuery,
  usePostLoginMutation,
  useGetProfileQuery,
  usePostRegistrationDataMutation
} = authApi;

export { authApi };
