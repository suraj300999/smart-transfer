
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getCurrentUrl } from '@/lib/config';
import type { RootState } from "@/lib/redux/store";
import { setData, setTotal } from "@/lib/redux/features/applications-slice";
import type { ApiApplication } from "@/lib/definitions";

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

export type CountPayload = {
    organisation: {
        organisationId: string;
        name: string;
    };
    admissionStatus: string;
    collegeStream?: string;
}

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
    searchStudentApplications: builder.query<ApiApplication[], SearchPayload>({
      query: (body: SearchPayload) => {
        return {
          url: "/search",
          method: "POST",
          body,
        };
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setData({ 
            status: arg.admissionStatus, 
            data: data,
          }));
        } catch (error) {
          console.error('Failed to fetch and set applications', error);
        }
      },
    }),
    countStudentApplications: builder.query<number, CountPayload>({
        query: (body: CountPayload) => ({
            url: '/count',
            method: 'POST',
            body,
        }),
        async onQueryStarted(arg, { dispatch, queryFulfilled }) {
            try {
                const { data } = await queryFulfilled;
                dispatch(setTotal({
                    status: arg.admissionStatus,
                    total: data,
                }));
            } catch (error) {
                console.error('Failed to fetch application count', error);
            }
        }
    })
  }),
});

export const { useLazySearchStudentApplicationsQuery, useLazyCountStudentApplicationsQuery } = applicationsApi;
