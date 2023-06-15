import authentication from '../apis/Onboarding/authenticationSlice'
import verifyemailOtp from '../apis/Onboarding/verifyEmailOtpSlice';

export const rootReducer = {
  authentication,
  verifyemailOtp,
}

export type RootState = ReturnType<typeof rootReducer>
