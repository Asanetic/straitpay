
import {mosyStateManager} from '../../../MosyUtils/hiveUtils';

const defaultTransactionsStateDefaults = {

  //state management for list page
  transactionsListData : [],
  transactionsListPageCount : 1,
  transactionsLoading: true,  
  parentUseEffectKey : 'loadTransactionsList',
  localEventSignature: 'loadTransactionsList',
  transactionsQuerySearchStr: '',

  
  //for profile page
  transactionsNode : {},
  transactionsActionStatus : 'add_transactions',
  paramtransactionsUptoken  : '',
  snackMessage : '',
  snackOnDone : ()=>()=>{},
  transactionsUptoken:'',
  transactionsNode : {},
  activeScrollId : 'TransactionsProfileTray',
  
  //dataScript
  transactionsCustomProfileQuery : '',
  appUsersCustomProfileQuery : ``,
walletsCustomProfileQuery : ``,

  
  // ... other base defaults
};

export function useTransactionsState(overrides = {}) {
  const combinedDefaults = { ...defaultTransactionsStateDefaults, ...overrides };
  return mosyStateManager(combinedDefaults);
}

