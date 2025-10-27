import {createSlice} from "@reduxjs/toolkit";

const fetchStatusSlice = createSlice({
  name: 'fetchStatus',
  initialState: {
    fetchDone: false,
    currentlyFetching: false,
  },
  reducers: {
    markFetchDone: (store,action) => {
      store.fetchDone = true;
    },
    markFetchingStarted: (store,action) => {
      store.currentlyFetching=true;
    },
    markFetchingFinished: (store,action) => {
      store.currentlyFetching = false;
    }
  }
});

export const fetchStatusActions = fetchStatusSlice.actions;

export default fetchStatusSlice;