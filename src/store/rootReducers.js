import authentication from '../apis/Onboarding/authenticationSlice'

export const rootReducer = {
  authentication,
}

export type RootState = ReturnType<typeof rootReducer>
