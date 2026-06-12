
/**
 * AUTO-GENERATED BATCH MUTATIONS
 * DO NOT EDIT MANUALLY
 */

export const WalletsBatchMutations = {
"_transactions_transaction_number_record_id": {"type":"join","table":"transactions","link":"record_id:destination_wallet_id","select":{"_transactions_transaction_number_record_id":"transaction_number"}},
"_app_users_full_name_user_id": {"type":"join","table":"app_users","link":"user_id:record_id","select":{"_app_users_full_name_user_id":"full_name"}}
};

export const listWalletsMutationKeys = {
"_transactions_transaction_number_record_id": [],
"_app_users_full_name_user_id": [],

};

export default listWalletsMutationKeys;
