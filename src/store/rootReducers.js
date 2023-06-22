import authentication from '../apis/Onboarding/authenticationSlice'
import verifyemailOtp from '../apis/Onboarding/verifyEmailOtpSlice';
import resendEmail from '../apis/Onboarding/resendEmailSlice';
import dashboardTabData from '../apis/Onboarding/dashboardTabDataSlice';
import dashboardscreener from '../apis/Onboarding/dashboardScreenerSlice';

export const rootReducer = {
  authentication,
  verifyemailOtp,
  resendEmail,
  dashboardTabData,
  dashboardscreener,
}

export type RootState = ReturnType<typeof rootReducer>
