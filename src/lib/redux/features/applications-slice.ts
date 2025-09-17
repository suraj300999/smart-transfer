import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { applicationsApi } from '@/services/applications.api';
import type { ApiApplication, ApplicationStatus } from '@/lib/definitions';

interface ApplicationsState {
  data: { [key in ApplicationStatus]?: ApiApplication[] };
  loading: { [key in ApplicationStatus]?: boolean };
  error: { [key in ApplicationStatus]?: string | null };
}

const initialState: ApplicationsState = {
  data: {},
  loading: {},
  error: {},
};

const statusMapping: { [key: string]: ApplicationStatus } = {
    "incomplete": "Pending",
    "kph-pch-review": "Reviewed",
    "review-deny": "Registrar Review",
    "faculty": "Faculty Review",
    "admissible": "Approved",
    "review-eop": "Waitlisted",
    "denied": "Rejected",
    "waitlist": "Waitlisted", // Added as per user request, maps to same as review-eop
};

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        applicationsApi.endpoints.searchStudentApplications.matchPending,
        (state, action) => {
          const apiStatus = action.meta.arg.originalArgs.admissionStatus;
          const frontendStatus = statusMapping[apiStatus];
          if (frontendStatus) {
            state.loading[frontendStatus] = true;
            state.error[frontendStatus] = null;
          }
        }
      )
      .addMatcher(
        applicationsApi.endpoints.searchStudentApplications.matchFulfilled,
        (state, action: PayloadAction<{ content: ApiApplication[] }>) => {
          const apiStatus = action.meta.arg.originalArgs.admissionStatus;
          const frontendStatus = statusMapping[apiStatus];
          if (frontendStatus) {
            state.loading[frontendStatus] = false;
            state.data[frontendStatus] = action.payload.content;
          }
        }
      )
      .addMatcher(
        applicationsApi.endpoints.searchStudentApplications.matchRejected,
        (state, action) => {
          const apiStatus = action.meta.arg.originalArgs.admissionStatus;
          const frontendStatus = statusMapping[apiStatus];
           if (frontendStatus) {
            state.loading[frontendStatus] = false;
            state.error[frontendStatus] = action.error.message || 'Failed to fetch applications';
          }
        }
      );
  },
});

export default applicationsSlice.reducer;
