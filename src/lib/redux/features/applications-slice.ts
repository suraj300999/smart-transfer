import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ApiApplication, ApplicationStatus } from '@/lib/definitions';

interface ApplicationsState {
  data: { [key in ApplicationStatus]?: ApiApplication[] };
  loading: { [key in ApplicationStatus]?: boolean };
  error: { [key in ApplicationStatus]?: string | null };
  total: { [key in ApplicationStatus]?: number };
}

const initialState: ApplicationsState = {
  data: {},
  loading: {},
  error: {},
  total: {},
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
  reducers: {
    setData(state, action: PayloadAction<{ status: string, data: ApiApplication[]}>) {
        const frontendStatus = statusMapping[action.payload.status];
        if (frontendStatus) {
            state.data[frontendStatus] = action.payload.data;
            state.loading[frontendStatus] = false;
            state.error[frontendStatus] = null;
        }
    },
    setTotal(state, action: PayloadAction<{ status: string, total: number }>) {
        const frontendStatus = statusMapping[action.payload.status];
        if (frontendStatus) {
            state.total[frontendStatus] = action.payload.total;
        }
    },
    setLoading(state, action: PayloadAction<{ status: string, isLoading: boolean }>) {
        const frontendStatus = statusMapping[action.payload.status];
        if (frontendStatus) {
            state.loading[frontendStatus] = action.payload.isLoading;
        }
    },
    setError(state, action: PayloadAction<{ status: string, error: string | null }>) {
        const frontendStatus = statusMapping[action.payload.status];
        if (frontendStatus) {
            state.error[frontendStatus] = action.payload.error;
            state.loading[frontendStatus] = false;
        }
    }
  },
});

export const { setData, setTotal, setLoading, setError } = applicationsSlice.actions;
export default applicationsSlice.reducer;
