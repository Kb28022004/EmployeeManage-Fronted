import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const EMPLOYEE_API = `${import.meta.env.VITE_API_BASE_URL}/api/v1/employees`;

export const employeeApi = createApi({
  reducerPath: "employeeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: EMPLOYEE_API,
    credentials: "include",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("authToken");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  tagTypes: ["EMPLOYEE"],
  endpoints: (builder) => ({
    getAllEmployee: builder.query({
      query: ({ search, page, gender, isActive, limit }) => ({
        url: "",
        method: "GET",
        params: {
          search,
          page,
          gender,
          isActive,
          limit,
        },
      }),
      providesTags: ["EMPLOYEE"],
    }),
    getEmployeeDashboardData: builder.query({
      query: () => ({
        url: "/dashboard",
        method: "GET",
      }),
    }),
    getSingleEmployeeData: builder.query({
      query: (id) => ({
        url: `/${id}`,
        method: "GET",
      }),
    }),
    deleteEmployee: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
           invalidatesTags: ["EMPLOYEE"],
    }),
    createNewEmployee: builder.mutation({
      query: (formData) => ({
        url: ``,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["EMPLOYEE"],
    }),
     editEmployee: builder.mutation({
      query: ({values,id}) => ({
        url: `/${id}`,
        method: "PUT",
        body: values,
      }),
      invalidatesTags: ["EMPLOYEE"],
    }),
  }),
  
});

export const {
  useGetAllEmployeeQuery,
  useGetEmployeeDashboardDataQuery,
  useCreateNewEmployeeMutation,
  useEditEmployeeMutation,
  useGetSingleEmployeeDataQuery,
useDeleteEmployeeMutation
} = employeeApi;
