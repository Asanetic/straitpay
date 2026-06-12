
$app_users_table_script = "


`primkey` int(11) PRIMARY KEY AUTO_INCREMENT,
`record_id` varchar(100) NOT NULL,

`account_type` varchar(500),
`business_name` varchar(500),
`full_name` varchar(500),
`phone_number` varchar(50),
`alternative_phone_number` varchar(50),
`email_address` varchar(255),
`password` varchar(500),
`country` varchar(500),
`city` varchar(500),
`physical_address` varchar(500),
`postal_address` varchar(500),
`national_id_number` varchar(500),
`passport_number` varchar(500),
`kra_pin` varchar(500),
`company_registration_number` varchar(500),
`profile_photo` text,
`company_logo` varchar(500),
`preferred_currency` varchar(500),
`account_status` varchar(500),
`email_verified` varchar(255),
`phone_verified` varchar(50),
`last_login_on` datetime,
`created_on` datetime,
`updated_on` datetime,

`created_at` datetime DEFAULT CURRENT_TIMESTAMP,
`updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
`hive_site_id` varchar(100),
`hive_site_name` varchar(255)

        

";

$app_users_table = 'app_users';

create_table(

    $mysqliconn,
    $dbname,
    $app_users_table,
    $app_users_table_script

);





$wallets_table_script = "


`primkey` int(11) PRIMARY KEY AUTO_INCREMENT,
`record_id` varchar(100) NOT NULL,

`user_id` varchar(500),
`wallet_number` varchar(500),
`currency_code` varchar(500),
`wallet_balance` decimal(10,2),
`wallet_status` varchar(500),
`created_on` datetime,
`updated_on` datetime,

`created_at` datetime DEFAULT CURRENT_TIMESTAMP,
`updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
`hive_site_id` varchar(100),
`hive_site_name` varchar(255)

        

";

$wallets_table = 'wallets';

create_table(

    $mysqliconn,
    $dbname,
    $wallets_table,
    $wallets_table_script

);





$transactions_table_script = "


`primkey` int(11) PRIMARY KEY AUTO_INCREMENT,
`record_id` varchar(100) NOT NULL,

`transaction_number` varchar(500),
`user_id` varchar(500),
`transaction_type` varchar(500),
`source_wallet_id` varchar(500),
`destination_wallet_id` varchar(500),
`source_currency` varchar(500),
`destination_currency` varchar(500),
`amount` decimal(10,2),
`exchange_rate` varchar(500),
`converted_amount` decimal(10,2),
`transaction_fee` varchar(500),
`reference_number` varchar(500),
`transaction_notes` longtext,
`transaction_status` varchar(500),
`completed_on` datetime,
`created_on` datetime,

`created_at` datetime DEFAULT CURRENT_TIMESTAMP,
`updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
`hive_site_id` varchar(100),
`hive_site_name` varchar(255)

        

";

$transactions_table = 'transactions';

create_table(

    $mysqliconn,
    $dbname,
    $transactions_table,
    $transactions_table_script

);




