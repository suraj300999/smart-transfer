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
    "admissible": "Approved",
    "review-eop": "Waitlisted",
    "denied": "Rejected",
    "waitlist": "Faculty Review",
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
            // When data comes in for a status, append it if data already exists
            // This handles multiple api statuses mapping to the same frontend status
            const existingData = state.data[frontendStatus] || [];
            const newData = action.payload.content; // Correctly access the 'content' property
            const combinedData = [...existingData];
            const existingIds = new Set(existingData.map(app => app.id));
            
            if (newData) {
                newData.forEach(app => {
                  if (!existingIds.has(app.id)) {
                    combinedData.push(app);
                  }
                });
            }

            state.data[frontendStatus] = combinedData;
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
