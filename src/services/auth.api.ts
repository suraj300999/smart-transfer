import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { getCurrentUrl } from '@/lib/config';

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getCurrentUrl()}/virtueAuth`,
  }),
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: (body: { username: string; password: string }) => {
        return {
          url: "/login",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body,
          responseHandler: (response) => response.text(), // Handle plain text token
        };
      },
    }),
    getLoggedUser: builder.query({
      query: () => {
        const token = Cookies.get("auth_token");
        return {
          url: "tokenStatus",
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
    }),
  }),
});

export const { useLoginUserMutation, useGetLoggedUserQuery } = authApi;

export async function getTokenStatus(token: string) {
    const response = await fetch(`${getCurrentUrl()}/virtueAuth/tokenStatus`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to get token status' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}
