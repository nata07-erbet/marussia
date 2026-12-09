import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL, ReqRoutes } from "../const/const";
import {
  IAuthResult,
  IAuthInfo,
  IProfile,
  IRegisterResult,
  IRegisterData,
} from "../types/types";

const authApiTag = "Auth";

const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
  }),
  tagTypes: [authApiTag],
  endpoints: (builder) => ({
    postLogout: builder.mutation<IAuthResult, void>({
      query: () => ({
        url: ReqRoutes.AUTH_LOGOUT,
        method: "GET",
      }),
      invalidatesTags: [authApiTag], //???
    }),

    postLogin: builder.mutation<IAuthResult, IAuthInfo>({
      query: (credentials) => ({
        url: ReqRoutes.AUTH_LOGIN,
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: [authApiTag],
    }),

    getProfile: builder.query<IProfile, void>({
      query: () => ReqRoutes.PROFILE,
      providesTags: [authApiTag],
    }),

    postRegistrationData: builder.mutation<IRegisterResult, IRegisterData>({
      query: (data) => ({
        url: ReqRoutes.USER,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  usePostLogoutMutation,
  usePostLoginMutation,
  useGetProfileQuery,
  usePostRegistrationDataMutation,
} = authApi;

export { authApi };
