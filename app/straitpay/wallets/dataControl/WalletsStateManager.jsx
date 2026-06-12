
import {mosyStateManager} from '../../../MosyUtils/hiveUtils';

const defaultWalletsStateDefaults = {

  //state management for list page
  walletsListData : [],
  walletsListPageCount : 1,
  walletsLoading: true,  
  parentUseEffectKey : 'loadWalletsList',
  localEventSignature: 'loadWalletsList',
  walletsQuerySearchStr: '',

  
  //for profile page
  walletsNode : {},
  walletsActionStatus : 'add_wallets',
  paramwalletsUptoken  : '',
  snackMessage : '',
  snackOnDone : ()=>()=>{},
  walletsUptoken:'',
  walletsNode : {},
  activeScrollId : 'WalletsProfileTray',
  
  //dataScript
  walletsCustomProfileQuery : '',
  appUsersCustomProfileQuery : ``,
transactionsCustomProfileQuery : ``,

  
  // ... other base defaults
};

export function useWalletsState(overrides = {}) {
  const combinedDefaults = { ...defaultWalletsStateDefaults, ...overrides };
  return mosyStateManager(combinedDefaults);
}

