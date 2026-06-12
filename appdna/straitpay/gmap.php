
<?php

/*
|--------------------------------------------------------------------------
| Generated Mapping String
|--------------------------------------------------------------------------
*/

/*

smart_messages:recipient_name|related_record_id:record_id:app_users(User Profile),related_record_id:record_id:transactions(Transaction),related_record_id:record_id:smart_payment_requests(Payment Request)

app_users:full_name|record_id:user_id:wallets(User Wallets),record_id:user_id:transactions(Transaction History),record_id:related_record_id:smart_payment_requests(Payment Requests),record_id:related_record_id:smart_payments(Payments),record_id:related_record_id:smart_messages(Message History)

wallets:wallet_number|user_id:record_id:app_users(User Profile),record_id:source_wallet_id:transactions(Outgoing Transactions),record_id:destination_wallet_id:transactions(Incoming Transactions)

transactions:transaction_number|user_id:record_id:app_users(User Profile),source_wallet_id:record_id:wallets(Source Wallet),destination_wallet_id:record_id:wallets(Destination Wallet)

smart_payment_requests:request_title|related_record_id:record_id:app_users(User Profile),request_reference:request_reference:smart_payments(Payments),related_record_id:related_record_id:smart_messages(Messages)

smart_payments:payment_reference|request_reference:request_reference:smart_payment_requests(Request Details),related_record_id:record_id:app_users(User Profile)

smart_payment_settings:setting_name|

system_users:full_name|

 
*/



/*
|--------------------------------------------------------------------------
| Generated PHP Mapper
|--------------------------------------------------------------------------
*/




///Ai Notes  append mini list for interlinked data eg farmers & collections dont remove commented code replace instead 
$interlink_mapping_lists=[

    "smart_messages"=>[

        "smart_messages_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)    }",
            "module_name"=>"AppUsers",
            "list_title"=>"User Profile",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'appusers',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "smart_messages_transactions"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)        }",
            "module_name"=>"Transactions",
            "list_title"=>"Transaction",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'transactions',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "smart_messages_smart_payment_requests"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)            }",
            "module_name"=>"SmartPaymentRequests",
            "list_title"=>"Payment Request",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartpaymentrequests',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

    "app_users"=>[

        "app_users_wallets"=>[
            "filter_str"=>"{userId:btoa(app_usersNode?.record_id)    }",
            "module_name"=>"Wallets",
            "list_title"=>"User Wallets",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'wallets',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "app_users_transactions"=>[
            "filter_str"=>"{userId:btoa(app_usersNode?.record_id)        }",
            "module_name"=>"Transactions",
            "list_title"=>"Transaction History",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'transactions',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "app_users_smart_payment_requests"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)            }",
            "module_name"=>"SmartPaymentRequests",
            "list_title"=>"Payment Requests",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartpaymentrequests',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "app_users_smart_payments"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)                }",
            "module_name"=>"SmartPayments",
            "list_title"=>"Payments",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartpayments',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "app_users_smart_messages"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)                    }",
            "module_name"=>"SmartMessages",
            "list_title"=>"Message History",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartmessages',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

    "wallets"=>[

        "wallets_app_users"=>[
            "filter_str"=>"{recordId:btoa(walletsNode?.user_id)    }",
            "module_name"=>"AppUsers",
            "list_title"=>"User Profile",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'appusers',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "wallets_transactions"=>[
            "filter_str"=>"{destinationWalletId:btoa(walletsNode?.record_id)        }",
            "module_name"=>"Transactions",
            "list_title"=>"Incoming Transactions",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'transactions',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

    "transactions"=>[

        "transactions_app_users"=>[
            "filter_str"=>"{recordId:btoa(transactionsNode?.user_id)    }",
            "module_name"=>"AppUsers",
            "list_title"=>"User Profile",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'appusers',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "transactions_wallets"=>[
            "filter_str"=>"{recordId:btoa(transactionsNode?.destination_wallet_id)        }",
            "module_name"=>"Wallets",
            "list_title"=>"Destination Wallet",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'wallets',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

    "smart_payment_requests"=>[

        "smart_payment_requests_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_payment_requestsNode?.related_record_id)    }",
            "module_name"=>"AppUsers",
            "list_title"=>"User Profile",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'appusers',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "smart_payment_requests_smart_payments"=>[
            "filter_str"=>"{requestReference:btoa(smart_payment_requestsNode?.request_reference)        }",
            "module_name"=>"SmartPayments",
            "list_title"=>"Payments",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartpayments',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "smart_payment_requests_smart_messages"=>[
            "filter_str"=>"{relatedRecordId:btoa(smart_payment_requestsNode?.related_record_id)            }",
            "module_name"=>"SmartMessages",
            "list_title"=>"Messages",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartmessages',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

    "smart_payments"=>[

        "smart_payments_smart_payment_requests"=>[
            "filter_str"=>"{requestReference:btoa(smart_paymentsNode?.request_reference)    }",
            "module_name"=>"SmartPaymentRequests",
            "list_title"=>"Request Details",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'smartpaymentrequests',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

        "smart_payments_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_paymentsNode?.related_record_id)        }",
            "module_name"=>"AppUsers",
            "list_title"=>"User Profile",
            "event_name"=>"",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>'appusers',
            "event_path"=>"",
            "module_path"=>"",
            "list_url"=>"",
            "profile_url"=>"",
        ],

    ],

];



///Ai Notes append mini profile for interlinked data dont remove commented code replace instead
$interlink_mapping_profile=[

    "smart_messages"=>[

        "smart_messages_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)    }",
            "module_name"=>"AppUsers",
            "profile_title"=>"User Profile",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"appusers",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"app_users",
        ],

        "smart_messages_transactions"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)        }",
            "module_name"=>"Transactions",
            "profile_title"=>"Transaction",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"transactions",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"transactions",
        ],

        "smart_messages_smart_payment_requests"=>[
            "filter_str"=>"{recordId:btoa(smart_messagesNode?.related_record_id)            }",
            "module_name"=>"SmartPaymentRequests",
            "profile_title"=>"Payment Request",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartpaymentrequests",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_payment_requests",
        ],

    ],

    "app_users"=>[

        "app_users_wallets"=>[
            "filter_str"=>"{userId:btoa(app_usersNode?.record_id)    }",
            "module_name"=>"Wallets",
            "profile_title"=>"User Wallets",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"wallets",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"wallets",
        ],

        "app_users_transactions"=>[
            "filter_str"=>"{userId:btoa(app_usersNode?.record_id)        }",
            "module_name"=>"Transactions",
            "profile_title"=>"Transaction History",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"transactions",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"transactions",
        ],

        "app_users_smart_payment_requests"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)            }",
            "module_name"=>"SmartPaymentRequests",
            "profile_title"=>"Payment Requests",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartpaymentrequests",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_payment_requests",
        ],

        "app_users_smart_payments"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)                }",
            "module_name"=>"SmartPayments",
            "profile_title"=>"Payments",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartpayments",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_payments",
        ],

        "app_users_smart_messages"=>[
            "filter_str"=>"{relatedRecordId:btoa(app_usersNode?.record_id)                    }",
            "module_name"=>"SmartMessages",
            "profile_title"=>"Message History",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartmessages",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_messages",
        ],

    ],

    "wallets"=>[

        "wallets_app_users"=>[
            "filter_str"=>"{recordId:btoa(walletsNode?.user_id)    }",
            "module_name"=>"AppUsers",
            "profile_title"=>"User Profile",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"appusers",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"app_users",
        ],

        "wallets_transactions"=>[
            "filter_str"=>"{destinationWalletId:btoa(walletsNode?.record_id)        }",
            "module_name"=>"Transactions",
            "profile_title"=>"Incoming Transactions",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"transactions",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"transactions",
        ],

    ],

    "transactions"=>[

        "transactions_app_users"=>[
            "filter_str"=>"{recordId:btoa(transactionsNode?.user_id)    }",
            "module_name"=>"AppUsers",
            "profile_title"=>"User Profile",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"appusers",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"app_users",
        ],

        "transactions_wallets"=>[
            "filter_str"=>"{recordId:btoa(transactionsNode?.destination_wallet_id)        }",
            "module_name"=>"Wallets",
            "profile_title"=>"Destination Wallet",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"wallets",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"wallets",
        ],

    ],

    "smart_payment_requests"=>[

        "smart_payment_requests_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_payment_requestsNode?.related_record_id)    }",
            "module_name"=>"AppUsers",
            "profile_title"=>"User Profile",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"appusers",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"app_users",
        ],

        "smart_payment_requests_smart_payments"=>[
            "filter_str"=>"{requestReference:btoa(smart_payment_requestsNode?.request_reference)        }",
            "module_name"=>"SmartPayments",
            "profile_title"=>"Payments",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartpayments",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_payments",
        ],

        "smart_payment_requests_smart_messages"=>[
            "filter_str"=>"{relatedRecordId:btoa(smart_payment_requestsNode?.related_record_id)            }",
            "module_name"=>"SmartMessages",
            "profile_title"=>"Messages",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartmessages",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_messages",
        ],

    ],

    "smart_payments"=>[

        "smart_payments_smart_payment_requests"=>[
            "filter_str"=>"{requestReference:btoa(smart_paymentsNode?.request_reference)    }",
            "module_name"=>"SmartPaymentRequests",
            "profile_title"=>"Request Details",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"smartpaymentrequests",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"smart_payment_requests",
        ],

        "smart_payments_app_users"=>[
            "filter_str"=>"{recordId:btoa(smart_paymentsNode?.related_record_id)        }",
            "module_name"=>"AppUsers",
            "profile_title"=>"User Profile",
            "custom"=>false,
            "external"=>true,
            "enabled"=>true,
            "alias"=>"appusers",
            "event_name"=>"",
            "event_path"=>"",
            "list_table_name"=>"app_users",
        ],

    ],

];



///Ai Notes universal database connection mapping
$connection_col_mapping=[

    "smart_messages"=>[
        "related_record_id" => "smart_payment_requests:record_id:request_title:apiRoutes.smartpaymentrequests.base",
    ],

    "app_users"=>[
        "record_id" => "smart_messages:related_record_id:recipient_name:apiRoutes.smartmessages.base",
    ],

    "wallets"=>[
        "user_id" => "app_users:record_id:full_name:apiRoutes.appusers.base",
        "record_id" => "transactions:destination_wallet_id:transaction_number:apiRoutes.transactions.base",
    ],

    "transactions"=>[
        "user_id" => "app_users:record_id:full_name:apiRoutes.appusers.base",
        "destination_wallet_id" => "wallets:record_id:wallet_number:apiRoutes.wallets.base",
    ],

    "smart_payment_requests"=>[
        "related_record_id" => "smart_messages:related_record_id:recipient_name:apiRoutes.smartmessages.base",
        "request_reference" => "smart_payments:request_reference:payment_reference:apiRoutes.smartpayments.base",
    ],

    "smart_payments"=>[
        "request_reference" => "smart_payment_requests:request_reference:request_title:apiRoutes.smartpaymentrequests.base",
        "related_record_id" => "app_users:record_id:full_name:apiRoutes.appusers.base",
    ],

];


  
///Ai Notes on each row you add more actions eg, view collections, send message dont remove commented code replace instead
$list_drop_down_mappper=[

    "smart_messages"=>[

        "list : User Profile"=>[
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:listsmart_messages_result.related_record_id,parentName:listsmart_messages_result.recipient_name})",
            "file"=>"app_users-automapper",
            "module_name"=>"AppUsers",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_messages",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "alias"=>"appusers",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : Transaction"=>[
            "fe"=>"viewTransactions({childCol:`recordId`,parentColVal:listsmart_messages_result.related_record_id,parentName:listsmart_messages_result.recipient_name})",
            "file"=>"transactions-automapper",
            "module_name"=>"Transactions",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"smart_messages",
            "childTable"=>"transactions",
            "fileTitle"=>"Transaction",
            "alias"=>"transactions",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

        "list : Payment Request"=>[
            "fe"=>"viewSmartPaymentRequests({childCol:`recordId`,parentColVal:listsmart_messages_result.related_record_id,parentName:listsmart_messages_result.recipient_name})",
            "file"=>"smart_payment_requests-automapper",
            "module_name"=>"SmartPaymentRequests",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"smart_messages",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Payment Request",
            "alias"=>"smartpaymentrequests",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

    ],

    "app_users"=>[

        "list : User Wallets"=>[
            "fe"=>"viewWallets({childCol:`userId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})",
            "file"=>"wallets-automapper",
            "module_name"=>"Wallets",
            "functionType"=>"autoMapper",
            "parentName"=>"WalletsList",
            "parentTable"=>"app_users",
            "childTable"=>"wallets",
            "fileTitle"=>"User Wallets",
            "alias"=>"wallets",
            "functionType"=>"autoMapper",
            "basepath"=>"../../wallets/logicControl"
        ],

        "list : Transaction History"=>[
            "fe"=>"viewTransactions({childCol:`userId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})",
            "file"=>"transactions-automapper",
            "module_name"=>"Transactions",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"app_users",
            "childTable"=>"transactions",
            "fileTitle"=>"Transaction History",
            "alias"=>"transactions",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

        "list : Payment Requests"=>[
            "fe"=>"viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})",
            "file"=>"smart_payment_requests-automapper",
            "module_name"=>"SmartPaymentRequests",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Payment Requests",
            "alias"=>"smartpaymentrequests",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

        "list : Payments"=>[
            "fe"=>"viewSmartPayments({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})",
            "file"=>"smart_payments-automapper",
            "module_name"=>"SmartPayments",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentsList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_payments",
            "fileTitle"=>"Payments",
            "alias"=>"smartpayments",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpayments/logicControl"
        ],

        "list : Message History"=>[
            "fe"=>"viewSmartMessages({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})",
            "file"=>"smart_messages-automapper",
            "module_name"=>"SmartMessages",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartMessagesList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_messages",
            "fileTitle"=>"Message History",
            "alias"=>"smartmessages",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartmessages/logicControl"
        ],

    ],

    "wallets"=>[

        "list : User Profile"=>[
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:listwallets_result.user_id,parentName:listwallets_result.wallet_number})",
            "file"=>"app_users-automapper",
            "module_name"=>"AppUsers",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"wallets",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "alias"=>"appusers",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : Incoming Transactions"=>[
            "fe"=>"viewTransactions({childCol:`destinationWalletId`,parentColVal:listwallets_result.record_id,parentName:listwallets_result.wallet_number})",
            "file"=>"transactions-automapper",
            "module_name"=>"Transactions",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"wallets",
            "childTable"=>"transactions",
            "fileTitle"=>"Incoming Transactions",
            "alias"=>"transactions",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

    ],

    "transactions"=>[

        "list : User Profile"=>[
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:listtransactions_result.user_id,parentName:listtransactions_result.transaction_number})",
            "file"=>"app_users-automapper",
            "module_name"=>"AppUsers",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"transactions",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "alias"=>"appusers",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : Destination Wallet"=>[
            "fe"=>"viewWallets({childCol:`recordId`,parentColVal:listtransactions_result.destination_wallet_id,parentName:listtransactions_result.transaction_number})",
            "file"=>"wallets-automapper",
            "module_name"=>"Wallets",
            "functionType"=>"autoMapper",
            "parentName"=>"WalletsList",
            "parentTable"=>"transactions",
            "childTable"=>"wallets",
            "fileTitle"=>"Destination Wallet",
            "alias"=>"wallets",
            "functionType"=>"autoMapper",
            "basepath"=>"../../wallets/logicControl"
        ],

    ],

    "smart_payment_requests"=>[

        "list : User Profile"=>[
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:listsmart_payment_requests_result.related_record_id,parentName:listsmart_payment_requests_result.request_title})",
            "file"=>"app_users-automapper",
            "module_name"=>"AppUsers",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "alias"=>"appusers",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : Payments"=>[
            "fe"=>"viewSmartPayments({childCol:`requestReference`,parentColVal:listsmart_payment_requests_result.request_reference,parentName:listsmart_payment_requests_result.request_title})",
            "file"=>"smart_payments-automapper",
            "module_name"=>"SmartPayments",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentsList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"smart_payments",
            "fileTitle"=>"Payments",
            "alias"=>"smartpayments",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpayments/logicControl"
        ],

        "list : Messages"=>[
            "fe"=>"viewSmartMessages({childCol:`relatedRecordId`,parentColVal:listsmart_payment_requests_result.related_record_id,parentName:listsmart_payment_requests_result.request_title})",
            "file"=>"smart_messages-automapper",
            "module_name"=>"SmartMessages",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartMessagesList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"smart_messages",
            "fileTitle"=>"Messages",
            "alias"=>"smartmessages",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartmessages/logicControl"
        ],

    ],

    "smart_payments"=>[

        "list : Request Details"=>[
            "fe"=>"viewSmartPaymentRequests({childCol:`requestReference`,parentColVal:listsmart_payments_result.request_reference,parentName:listsmart_payments_result.payment_reference})",
            "file"=>"smart_payment_requests-automapper",
            "module_name"=>"SmartPaymentRequests",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"smart_payments",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Request Details",
            "alias"=>"smartpaymentrequests",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

        "list : User Profile"=>[
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:listsmart_payments_result.related_record_id,parentName:listsmart_payments_result.payment_reference})",
            "file"=>"app_users-automapper",
            "module_name"=>"AppUsers",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_payments",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "alias"=>"appusers",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

    ],

];


/// Ai Notes buttons you want on the profile /form page dont remove commented code replace instead 
$profile_mapper_buttons_list_=[

    "smart_messages"=>[

        "list : View User Profile"=>[
            "module_name"=>"AppUsers",
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})",
            "alias"=>"appusers",
            "file"=>"app_users-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_messages",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : View Transaction"=>[
            "module_name"=>"Transactions",
            "fe"=>"viewTransactions({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})",
            "alias"=>"transactions",
            "file"=>"transactions-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"smart_messages",
            "childTable"=>"transactions",
            "fileTitle"=>"Transaction",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

        "list : View Payment Request"=>[
            "module_name"=>"SmartPaymentRequests",
            "fe"=>"viewSmartPaymentRequests({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})",
            "alias"=>"smartpaymentrequests",
            "file"=>"smart_payment_requests-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"smart_messages",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Payment Request",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

    ],

    "app_users"=>[

        "list : View User Wallets"=>[
            "module_name"=>"Wallets",
            "fe"=>"viewWallets({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})",
            "alias"=>"wallets",
            "file"=>"wallets-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"WalletsList",
            "parentTable"=>"app_users",
            "childTable"=>"wallets",
            "fileTitle"=>"User Wallets",
            "functionType"=>"autoMapper",
            "basepath"=>"../../wallets/logicControl"
        ],

        "list : View Transaction History"=>[
            "module_name"=>"Transactions",
            "fe"=>"viewTransactions({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})",
            "alias"=>"transactions",
            "file"=>"transactions-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"app_users",
            "childTable"=>"transactions",
            "fileTitle"=>"Transaction History",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

        "list : View Payment Requests"=>[
            "module_name"=>"SmartPaymentRequests",
            "fe"=>"viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})",
            "alias"=>"smartpaymentrequests",
            "file"=>"smart_payment_requests-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Payment Requests",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

        "list : View Payments"=>[
            "module_name"=>"SmartPayments",
            "fe"=>"viewSmartPayments({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})",
            "alias"=>"smartpayments",
            "file"=>"smart_payments-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentsList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_payments",
            "fileTitle"=>"Payments",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpayments/logicControl"
        ],

        "list : View Message History"=>[
            "module_name"=>"SmartMessages",
            "fe"=>"viewSmartMessages({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})",
            "alias"=>"smartmessages",
            "file"=>"smart_messages-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartMessagesList",
            "parentTable"=>"app_users",
            "childTable"=>"smart_messages",
            "fileTitle"=>"Message History",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartmessages/logicControl"
        ],

    ],

    "wallets"=>[

        "list : View User Profile"=>[
            "module_name"=>"AppUsers",
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:walletsNode.user_id,parentName:walletsNode.wallet_number})",
            "alias"=>"appusers",
            "file"=>"app_users-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"wallets",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : View Incoming Transactions"=>[
            "module_name"=>"Transactions",
            "fe"=>"viewTransactions({childCol:`destinationWalletId`,parentColVal:walletsNode.record_id,parentName:walletsNode.wallet_number})",
            "alias"=>"transactions",
            "file"=>"transactions-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"TransactionsList",
            "parentTable"=>"wallets",
            "childTable"=>"transactions",
            "fileTitle"=>"Incoming Transactions",
            "functionType"=>"autoMapper",
            "basepath"=>"../../transactions/logicControl"
        ],

    ],

    "transactions"=>[

        "list : View User Profile"=>[
            "module_name"=>"AppUsers",
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:transactionsNode.user_id,parentName:transactionsNode.transaction_number})",
            "alias"=>"appusers",
            "file"=>"app_users-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"transactions",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : View Destination Wallet"=>[
            "module_name"=>"Wallets",
            "fe"=>"viewWallets({childCol:`recordId`,parentColVal:transactionsNode.destination_wallet_id,parentName:transactionsNode.transaction_number})",
            "alias"=>"wallets",
            "file"=>"wallets-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"WalletsList",
            "parentTable"=>"transactions",
            "childTable"=>"wallets",
            "fileTitle"=>"Destination Wallet",
            "functionType"=>"autoMapper",
            "basepath"=>"../../wallets/logicControl"
        ],

    ],

    "smart_payment_requests"=>[

        "list : View User Profile"=>[
            "module_name"=>"AppUsers",
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})",
            "alias"=>"appusers",
            "file"=>"app_users-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

        "list : View Payments"=>[
            "module_name"=>"SmartPayments",
            "fe"=>"viewSmartPayments({childCol:`requestReference`,parentColVal:smart_payment_requestsNode.request_reference,parentName:smart_payment_requestsNode.request_title})",
            "alias"=>"smartpayments",
            "file"=>"smart_payments-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentsList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"smart_payments",
            "fileTitle"=>"Payments",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpayments/logicControl"
        ],

        "list : View Messages"=>[
            "module_name"=>"SmartMessages",
            "fe"=>"viewSmartMessages({childCol:`relatedRecordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})",
            "alias"=>"smartmessages",
            "file"=>"smart_messages-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartMessagesList",
            "parentTable"=>"smart_payment_requests",
            "childTable"=>"smart_messages",
            "fileTitle"=>"Messages",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartmessages/logicControl"
        ],

    ],

    "smart_payments"=>[

        "list : View Request Details"=>[
            "module_name"=>"SmartPaymentRequests",
            "fe"=>"viewSmartPaymentRequests({childCol:`requestReference`,parentColVal:smart_paymentsNode.request_reference,parentName:smart_paymentsNode.payment_reference})",
            "alias"=>"smartpaymentrequests",
            "file"=>"smart_payment_requests-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"SmartPaymentRequestsList",
            "parentTable"=>"smart_payments",
            "childTable"=>"smart_payment_requests",
            "fileTitle"=>"Request Details",
            "functionType"=>"autoMapper",
            "basepath"=>"../../smartpaymentrequests/logicControl"
        ],

        "list : View User Profile"=>[
            "module_name"=>"AppUsers",
            "fe"=>"viewAppUsers({childCol:`recordId`,parentColVal:smart_paymentsNode.related_record_id,parentName:smart_paymentsNode.payment_reference})",
            "alias"=>"appusers",
            "file"=>"app_users-automapper",
            "functionType"=>"autoMapper",
            "parentName"=>"AppUsersList",
            "parentTable"=>"smart_payments",
            "childTable"=>"app_users",
            "fileTitle"=>"User Profile",
            "functionType"=>"autoMapper",
            "basepath"=>"../../appusers/logicControl"
        ],

    ],

];



    ///Auto generated profile data map
    $customProfileDataMap=[

        "smart_messages"=>[

        "app_users"=>[
            "_smart_messages_recipient_name_record_id"=>"smart_messagesNode?.recipient_name",
            "record_id"=>"smart_messagesNode?.related_record_id",
        ],

        "transactions"=>[
            "_smart_messages_recipient_name_record_id"=>"smart_messagesNode?.recipient_name",
            "record_id"=>"smart_messagesNode?.related_record_id",
        ],

        "smart_payment_requests"=>[
            "_smart_messages_recipient_name_record_id"=>"smart_messagesNode?.recipient_name",
            "record_id"=>"smart_messagesNode?.related_record_id",
        ],

    ],

    "app_users"=>[

        "wallets"=>[
            "_app_users_full_name_user_id"=>"app_usersNode?.full_name",
            "user_id"=>"app_usersNode?.record_id",
        ],

        "transactions"=>[
            "_app_users_full_name_user_id"=>"app_usersNode?.full_name",
            "user_id"=>"app_usersNode?.record_id",
        ],

        "smart_payment_requests"=>[
            "_app_users_full_name_related_record_id"=>"app_usersNode?.full_name",
            "related_record_id"=>"app_usersNode?.record_id",
        ],

        "smart_payments"=>[
            "_app_users_full_name_related_record_id"=>"app_usersNode?.full_name",
            "related_record_id"=>"app_usersNode?.record_id",
        ],

        "smart_messages"=>[
            "_app_users_full_name_related_record_id"=>"app_usersNode?.full_name",
            "related_record_id"=>"app_usersNode?.record_id",
        ],

    ],

    "wallets"=>[

        "app_users"=>[
            "_wallets_wallet_number_record_id"=>"walletsNode?.wallet_number",
            "record_id"=>"walletsNode?.user_id",
        ],

        "transactions"=>[
            "_wallets_wallet_number_destination_wallet_id"=>"walletsNode?.wallet_number",
            "destination_wallet_id"=>"walletsNode?.record_id",
        ],

    ],

    "transactions"=>[

        "app_users"=>[
            "_transactions_transaction_number_record_id"=>"transactionsNode?.transaction_number",
            "record_id"=>"transactionsNode?.user_id",
        ],

        "wallets"=>[
            "_transactions_transaction_number_record_id"=>"transactionsNode?.transaction_number",
            "record_id"=>"transactionsNode?.destination_wallet_id",
        ],

    ],

    "smart_payment_requests"=>[

        "app_users"=>[
            "_smart_payment_requests_request_title_record_id"=>"smart_payment_requestsNode?.request_title",
            "record_id"=>"smart_payment_requestsNode?.related_record_id",
        ],

        "smart_payments"=>[
            "_smart_payment_requests_request_title_request_reference"=>"smart_payment_requestsNode?.request_title",
            "request_reference"=>"smart_payment_requestsNode?.request_reference",
        ],

        "smart_messages"=>[
            "_smart_payment_requests_request_title_related_record_id"=>"smart_payment_requestsNode?.request_title",
            "related_record_id"=>"smart_payment_requestsNode?.related_record_id",
        ],

    ],

    "smart_payments"=>[

        "smart_payment_requests"=>[
            "_smart_payments_payment_reference_request_reference"=>"smart_paymentsNode?.payment_reference",
            "request_reference"=>"smart_paymentsNode?.request_reference",
        ],

        "app_users"=>[
            "_smart_payments_payment_reference_record_id"=>"smart_paymentsNode?.payment_reference",
            "record_id"=>"smart_paymentsNode?.related_record_id",
        ],

    ],

];




?>
