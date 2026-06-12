const MosyColumnFactory = {

   //-- app_users cols--//
  app_users: ["record_id", "account_type", "business_name", "full_name", "phone_number", "alternative_phone_number", "email_address", "password", "country", "city", "physical_address", "postal_address", "national_id_number", "passport_number", "kra_pin", "company_registration_number", "profile_photo", "preferred_currency", "account_status", "email_verified", "phone_verified", "last_login_on", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- mosy_sql_roll_back cols--//
  mosy_sql_roll_back: ["roll_bk_key", "table_name", "roll_type", "where_str", "roll_timestamp", "value_entries", "hive_site_id", "hive_site_name"],

   //-- page_manifest_ cols--//
  page_manifest_: ["manikey", "page_group", "site_id", "page_url", "hive_site_id", "hive_site_name", "project_id", "project_name"],

   //-- smart_message_templates cols--//
  smart_message_templates: ["record_id", "template_name", "template_code", "template_category", "message_channel", "subject", "message_content", "template_status", "created_by", "last_updated_by", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- smart_messages cols--//
  smart_messages: ["record_id", "message_number", "related_record_id", "recipient_name", "recipient_phone", "recipient_email", "message_channel", "message_subject", "message_content", "message_status", "delivery_status", "request_source", "request_id", "sent_by", "scheduled_for", "sent_on", "delivered_on", "read_on", "failed_on", "failure_reason", "created_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- smart_payment_requests cols--//
  smart_payment_requests: ["record_id", "request_reference", "request_title", "related_module", "related_record_id", "payer_name", "payer_phone", "payer_email", "amount_requested", "amount_paid", "balance_amount", "payment_shortcode", "payment_link", "request_notes", "expiry_date", "request_status", "created_by", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- smart_payment_settings cols--//
  smart_payment_settings: ["record_id", "setting_name", "setting_code", "setting_value", "setting_category", "setting_status", "created_by", "last_updated_by", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- smart_payments cols--//
  smart_payments: ["record_id", "payment_reference", "request_reference", "related_module", "related_record_id", "receipt_number", "payer_name", "payer_phone", "payer_email", "payment_method", "payment_channel", "transaction_code", "currency", "amount_paid", "payment_description", "payment_notes", "payment_date", "payment_status", "processed_by", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- system_module_manifest_ cols--//
  system_module_manifest_: ["record_id", "component_name", "module_key", "module_name", "permission_type", "capability_key", "access_name", "relative_path", "hive_site_id", "hive_site_name"],

   //-- system_role_bundles cols--//
  system_role_bundles: ["record_id", "bundle_id", "bundle_name", "remark", "hive_site_id", "hive_site_name"],

   //-- system_users cols--//
  system_users: ["record_id", "name", "email", "tel", "login_password", "ref_id", "regdate", "user_no", "user_pic", "user_gender", "last_seen", "about", "hive_site_id", "hive_site_name", "auth_token", "token_status", "token_expiring_in", "project_id", "project_name", "user_role"],

   //-- transactions cols--//
  transactions: ["record_id", "transaction_number", "user_id", "transaction_type", "source_wallet_id", "destination_wallet_id", "source_currency", "destination_currency", "amount", "exchange_rate", "converted_amount", "transaction_fee", "reference_number", "transaction_notes", "transaction_status", "completed_on", "created_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],

   //-- user_bundle_role_functions cols--//
  user_bundle_role_functions: ["record_id", "bundle_id", "bundle_name", "role_id", "role_name", "remark", "hive_site_id", "hive_site_name"],

   //-- user_manifest_ cols--//
  user_manifest_: ["admin_mkey", "user_id", "user_name", "role_id", "site_id", "role_name", "hive_site_id", "hive_site_name", "project_id", "project_name"],

   //-- wallets cols--//
  wallets: ["record_id", "user_id", "wallet_number", "currency_code", "wallet_balance", "wallet_status", "created_on", "updated_on", "created_at", "updated_at", "hive_site_id", "hive_site_name"],


};
export default MosyColumnFactory;