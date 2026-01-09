import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const AUTH_API = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: AUTH_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (values) => ({
        url: `/auth/login`,
        method: "POST",
        body: values,
      }),
    }),
    logout: builder.mutation({
      query: ({ token }) => ({
        url: `/auth/logout`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    viewProfile: builder.query({
      query: ({ token }) => ({
        url: `/auth/profile`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["FETCH_UPDATED_PROFILE_DATA"],
    }),
    editProfile: builder.mutation({
      query: ({ token, user }) => ({
        url: `/auth/profile`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: { user },
      }),
      invalidatesTags: ["FETCH_UPDATED_PROFILE_DATA"],
    }),
    forgotPassword: builder.mutation({
      query: (values) => ({
        url: `auth/forgot-password`,
        method: "POST",
      
        body: values,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (values ) => ({
        url: `auth/reset-password`,
        method: "POST",
       
        body: values,
      }),
    }),
    setNewForgotPassword: builder.mutation({
      query: ({ token, values }) => ({
        url: `auth/set-new-password`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: values,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useViewProfileQuery,
  useEditProfileMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useSetNewForgotPasswordMutation,
} = authApi;
