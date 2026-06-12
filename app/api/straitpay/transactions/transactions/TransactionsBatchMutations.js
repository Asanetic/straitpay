
/**
 * AUTO-GENERATED BATCH MUTATIONS
 * DO NOT EDIT MANUALLY
 */

export const TransactionsBatchMutations = {
"_app_users_full_name_user_id": {"type":"join","table":"app_users","link":"user_id:record_id","select":{"_app_users_full_name_user_id":"full_name"}},
"_wallets_wallet_number_destination_wallet_id": {"type":"join","table":"wallets","link":"destination_wallet_id:record_id","select":{"_wallets_wallet_number_destination_wallet_id":"wallet_number"}}
};

export const listTransactionsMutationKeys = {
"_app_users_full_name_user_id": [],
"_wallets_wallet_number_destination_wallet_id": [],

};

export default listTransactionsMutationKeys;
