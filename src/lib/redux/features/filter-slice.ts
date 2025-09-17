import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  collegeStream: string;
}

const initialState: FilterState = {
  collegeStream: 'Business Administration', // Default value
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCollegeStream(state, action: PayloadAction<string>) {
      state.collegeStream = action.payload;
    },
  },
});

export const { setCollegeStream } = filterSlice.actions;
export default filterSlice.reducer;
