import { configureStore } from '@reduxjs/toolkit';

// We'll import reducers later
const store = configureStore({
  reducer: {
    // auth: authReducer,
    // hackathons: hackathonReducer,
    // teams: teamReducer,
    // invites: inviteReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;