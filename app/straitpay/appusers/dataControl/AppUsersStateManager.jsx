
import {mosyStateManager} from '../../../MosyUtils/hiveUtils';

const defaultAppUsersStateDefaults = {

  //state management for list page
  appUsersListData : [],
  appUsersListPageCount : 1,
  appUsersLoading: true,  
  parentUseEffectKey : 'loadAppUsersList',
  localEventSignature: 'loadAppUsersList',
  appUsersQuerySearchStr: '',

  
  //for profile page
  app_usersNode : {},
  appUsersActionStatus : 'add_app_users',
  paramappUsersUptoken  : '',
  snackMessage : '',
  snackOnDone : ()=>()=>{},
  appUsersUptoken:'',
  appUsersNode : {},
  activeScrollId : 'AppUsersProfileTray',
  
  //dataScript
  appUsersCustomProfileQuery : '',
  walletsCustomProfileQuery : ``,
transactionsCustomProfileQuery : ``,
smartPaymentRequestsCustomProfileQuery : ``,
smartPaymentsCustomProfileQuery : ``,
smartMessagesCustomProfileQuery : ``,

  
  // ... other base defaults
};

export function useAppUsersState(overrides = {}) {
  const combinedDefaults = { ...defaultAppUsersStateDefaults, ...overrides };
  return mosyStateManager(combinedDefaults);
}

