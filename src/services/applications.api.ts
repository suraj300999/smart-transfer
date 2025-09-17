import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getCurrentUrl } from '@/lib/config';
import type { RootState } from "@/lib/redux/store";

export type SearchPayload = {
    organisation: {
        organisationId: string;
        name: string;
    };
    admissionStatus: string;
    collegeStream?: string;
    pagination: {
        pageNo: number;
        totalSize: number;
    };
};

export const applicationsApi = createApi({
  reducerPath: "applicationsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getCurrentUrl()}/acceptance/studentApplication`,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).auth.token;
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        headers.set('Content-Type', 'application/json');
        return headers;
    }
  }),
  endpoints: (builder) => ({
    searchStudentApplications: builder.query({
      query: (body: SearchPayload) => {
        return {
          url: "/search",
          method: "POST",
          body,
        };
      },
    }),
  }),
});

export const { useSearchStudentApplicationsQuery, useLazySearchStudentApplicationsQuery } = applicationsApi;
