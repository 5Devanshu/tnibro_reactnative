import authentication from '../apis/Onboarding/authenticationSlice';
import verifyemailOtp from '../apis/Onboarding/verifyEmailOtpSlice';
import resendEmail from '../apis/Onboarding/resendEmailSlice';
import dashboardTabData from '../apis/Onboarding/dashboardTabDataSlice';
import dashboardscreener from '../apis/Onboarding/dashboardScreenerSlice';
import selectedFilters from '../apis/Onboarding/selectedFiltersSlice';
import forgotPassword from '../apis/Onboarding/forgotPasswordSlice';
import searchfield from '../apis/Onboarding/SearchSlice'
import totalWatchlist from '../apis/Onboarding/watchlistSlice';
import gainerdata from '../apis/Onboarding/gainerSlice';
import totalalert from '../apis/Onboarding/totalAlertSlice';
import options from '../apis/Onboarding/OptionsSlice';
import deactivateId from '../apis/Onboarding/DeactivateSlice';
import activationId from '../apis/Onboarding/ActivationSlice';

export const rootReducer = {
  authentication,
  verifyemailOtp,
  resendEmail,
  dashboardTabData,
  dashboardscreener,
  selectedFilters, //use for clear the filter
  forgotPassword,
  searchfield,
  totalWatchlist,
  gainerdata,
  totalalert,
  options,
  deactivateId,
  activationId,
};

export type RootState = ReturnType<typeof rootReducer>;
