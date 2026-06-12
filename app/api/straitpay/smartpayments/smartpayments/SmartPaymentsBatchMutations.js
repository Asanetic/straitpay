
/**
 * AUTO-GENERATED BATCH MUTATIONS
 * DO NOT EDIT MANUALLY
 */

export const SmartPaymentsBatchMutations = {
"_smart_payment_requests_request_title_request_reference": {"type":"join","table":"smart_payment_requests","link":"request_reference:request_reference","select":{"_smart_payment_requests_request_title_request_reference":"request_title"}},
"_app_users_full_name_related_record_id": {"type":"join","table":"app_users","link":"related_record_id:record_id","select":{"_app_users_full_name_related_record_id":"full_name"}}
};

export const listSmartPaymentsMutationKeys = {
"_smart_payment_requests_request_title_request_reference": [],
"_app_users_full_name_related_record_id": [],

};

export default listSmartPaymentsMutationKeys;
