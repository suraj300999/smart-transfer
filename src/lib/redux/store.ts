import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth-slice'
import applicationsReducer from './features/applications-slice'
import filterReducer from './features/filter-slice'
import { authApi } from '@/services/auth.api'
import { applicationsApi } from '@/services/applications.api'

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      applications: applicationsReducer,
      filter: filterReducer,
      [authApi.reducerPath]: authApi.reducer,
      [applicationsApi.reducerPath]: applicationsApi.reducer,
    },
    middleware: (getDefaultMiddleware) => 
      getDefaultMiddleware()
        .concat(authApi.middleware)
        .concat(applicationsApi.middleware),
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
