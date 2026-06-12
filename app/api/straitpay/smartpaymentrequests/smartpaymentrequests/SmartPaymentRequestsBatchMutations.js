
/**
 * AUTO-GENERATED BATCH MUTATIONS
 * DO NOT EDIT MANUALLY
 */

export const SmartPaymentRequestsBatchMutations = {
"_smart_payments_payment_reference_request_reference": {"type":"join","table":"smart_payments","link":"request_reference:request_reference","select":{"_smart_payments_payment_reference_request_reference":"payment_reference"}},
"_smart_messages_recipient_name_related_record_id": {"type":"join","table":"smart_messages","link":"related_record_id:related_record_id","select":{"_smart_messages_recipient_name_related_record_id":"recipient_name"}}
};

export const listSmartPaymentRequestsMutationKeys = {
"_smart_payments_payment_reference_request_reference": [],
"_smart_messages_recipient_name_related_record_id": [],

};

export default listSmartPaymentRequestsMutationKeys;
