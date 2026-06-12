<?php

/*
|--------------------------------------------------------------------------
| Generated Event Mapping String
|--------------------------------------------------------------------------
*/

/*

// APP USERS

app_users:send-message:profile|''|send,Send Message,sendUserMessage,../logicControl
@sendUserMessage:SmartMsg:app_users=Send message to ${app_usersNode?.full_name},tel:phone_number,email:email_address,record_id:record_id,name:full_name|Send message;Account Notification;Hello ${app_usersNode?.full_name}

app_users:create-payment-request:profile|''|credit-card,Request Payment,requestUserPayment,../logicControl
@requestUserPayment:SmartPay:app_users=Create payment request for ${app_usersNode?.full_name},payer_phone:phone_number,payer_email:email_address,related_record_id:record_id,payer_name:full_name|Payment Request

app_users:activate-account:profile|'record_id'|check-circle,Activate Account,activateAccount,../logicControl
@activateAccount:DataMapUpdate:app_users=Activate user account,account_status|Active

app_users:suspend-account:profile|'record_id'|pause-circle,Suspend Account,suspendAccount,../logicControl
@suspendAccount:DataMapUpdate:app_users=Suspend user account,account_status|Suspended

app_users:verify-email:profile|'record_id'|envelope,Verify Email,verifyEmail,../logicControl
@verifyEmail:DataMapUpdate:app_users=Verify email,email_verified|Yes

app_users:verify-phone:profile|'record_id'|phone,Verify Phone,verifyPhone,../logicControl
@verifyPhone:DataMapUpdate:app_users=Verify phone,phone_verified|Yes

app_users:create-wallet:profile|'record_id'|wallet,Create Wallet,createWallet,../logicControl
@createWallet:DataMapAdd:wallets=Create wallet for {{full_name}},app_users:record_id|user_id:record_id

app_users:active-users:list|'Active'|check-circle,Active Users,filterActiveUsers,../logicControl
@filterActiveUsers:DataQueryCol:app_users=account_status,Active

app_users:suspended-users:list|'Suspended'|pause-circle,Suspended Users,filterSuspendedUsers,../logicControl
@filterSuspendedUsers:DataQueryCol:app_users=account_status,Suspended

// WALLETS

wallets:deposit-funds:profile|'record_id'|plus-circle,Deposit Funds,depositFunds,../logicControl
@depositFunds:DataMapAdd:transactions=Create deposit transaction,wallets:record_id|source_wallet_id:record_id

wallets:withdraw-funds:profile|'record_id'|minus-circle,Withdraw Funds,withdrawFunds,../logicControl
@withdrawFunds:DataMapAdd:transactions=Create withdrawal transaction,wallets:record_id|source_wallet_id:record_id

wallets:transfer-funds:profile|'record_id'|exchange,Transfer Funds,transferFunds,../logicControl
@transferFunds:DataMapAdd:transactions=Create transfer transaction,wallets:record_id|source_wallet_id:record_id

wallets:freeze-wallet:profile|'record_id'|lock,Freeze Wallet,freezeWallet,../logicControl
@freezeWallet:DataMapUpdate:wallets=Freeze wallet,wallet_status|Frozen

wallets:activate-wallet:profile|'record_id'|unlock,Activate Wallet,activateWallet,../logicControl
@activateWallet:DataMapUpdate:wallets=Activate wallet,wallet_status|Active

wallets:active-wallets:list|'Active'|wallet,Active Wallets,filterActiveWallets,../logicControl
@filterActiveWallets:DataQueryCol:wallets=wallet_status,Active

wallets:frozen-wallets:list|'Frozen'|lock,Frozen Wallets,filterFrozenWallets,../logicControl
@filterFrozenWallets:DataQueryCol:wallets=wallet_status,Frozen

// TRANSACTIONS

transactions:approve-transaction:profile|'record_id'|check-circle,Approve Transaction,approveTransaction,../logicControl
@approveTransaction:DataMapUpdate:transactions=Approve transaction,transaction_status|Approved

transactions:reject-transaction:profile|'record_id'|x-circle,Reject Transaction,rejectTransaction,../logicControl
@rejectTransaction:DataMapUpdate:transactions=Reject transaction,transaction_status|Rejected

transactions:mark-completed:profile|'record_id'|badge-check,Mark Completed,completeTransaction,../logicControl
@completeTransaction:DataMapUpdate:transactions=Complete transaction,transaction_status|Completed

transactions:send-receipt:profile|''|send,Send Receipt,sendTransactionReceipt,../logicControl
@sendTransactionReceipt:SmartMsg:transactions=Send receipt,tel:user_phone,email:user_email,record_id:record_id|Transaction Receipt;Your transaction has been processed.

transactions:pending-transactions:list|'Pending'|clock,Pending Transactions,filterPendingTransactions,../logicControl
@filterPendingTransactions:DataQueryCol:transactions=transaction_status,Pending

transactions:completed-transactions:list|'Completed'|check-circle,Completed Transactions,filterCompletedTransactions,../logicControl
@filterCompletedTransactions:DataQueryCol:transactions=transaction_status,Completed

transactions:failed-transactions:list|'Failed'|x-circle,Failed Transactions,filterFailedTransactions,../logicControl
@filterFailedTransactions:DataQueryCol:transactions=transaction_status,Failed

// SMART PAYMENT REQUESTS

smart_payment_requests:send-request:profile|''|send,Send Payment Request,sendPaymentRequest,../logicControl
@sendPaymentRequest:SmartPay:smart_payment_requests=Send payment request,payer_phone:payer_phone,payer_email:payer_email,related_record_id:related_record_id,payer_name:payer_name

smart_payment_requests:mark-paid:profile|'record_id'|check-circle,Mark Paid,markRequestPaid,../logicControl
@markRequestPaid:DataMapUpdate:smart_payment_requests=Request paid,request_status|Paid

smart_payment_requests:mark-expired:profile|'record_id'|clock,Mark Expired,markRequestExpired,../logicControl
@markRequestExpired:DataMapUpdate:smart_payment_requests=Request expired,request_status|Expired

smart_payment_requests:pending-requests:list|'Pending'|clock,Pending Requests,filterPendingRequests,../logicControl
@filterPendingRequests:DataQueryCol:smart_payment_requests=request_status,Pending

// SMART PAYMENTS

smart_payments:send-receipt:profile|''|send,Send Receipt,sendPaymentReceipt,../logicControl
@sendPaymentReceipt:SmartMsg:smart_payments=Send receipt,tel:payer_phone,email:payer_email,record_id:related_record_id,name:payer_name|Payment Receipt;Thank you for your payment.

smart_payments:confirm-payment:profile|'record_id'|check-circle,Confirm Payment,confirmPayment,../logicControl
@confirmPayment:DataMapUpdate:smart_payments=Confirm payment,payment_status|Paid

smart_payments:failed-payments:list|'Failed'|x-circle,Failed Payments,filterFailedPayments,../logicControl
@filterFailedPayments:DataQueryCol:smart_payments=payment_status,Failed

smart_payments:successful-payments:list|'Paid'|check-circle,Successful Payments,filterSuccessfulPayments,../logicControl
@filterSuccessfulPayments:DataQueryCol:smart_payments=payment_status,Paid

// SMART MESSAGES

smart_messages:resend-message:profile|''|send,Resend Message,resendMessage,../logicControl
@resendMessage:SmartMsg:smart_messages=Resend message,tel:recipient_phone,email:recipient_email,record_id:related_record_id,name:recipient_name|${smart_messagesNode?.message_subject};${smart_messagesNode?.message_content}

smart_messages:mark-read:profile|'record_id'|check-circle,Mark Read,markMessageRead,../logicControl
@markMessageRead:DataMapUpdate:smart_messages=Mark message read,message_status|Read

smart_messages:failed-messages:list|'Failed'|x-circle,Failed Messages,filterFailedMessages,../logicControl
@filterFailedMessages:DataQueryCol:smart_messages=delivery_status,Failed


*/

/*
|--------------------------------------------------------------------------
| Generated Event Mapper Array
|--------------------------------------------------------------------------
*/

$eventMappingArray=[

    "app_users"=>[

        "profile"=>[

            "send: Send Message" => [
                "fe" => "sendUserMessage('')",
                "be" => "sendUserMessage()",
                "file" => "send-message",
                "funName" => "sendUserMessage",
                "destTable" => "app_users",
                "logicFlow" => "Send message to \${app_usersNode?.full_name},tel:phone_number,email:email_address,record_id:record_id,name:full_name|Send message;Account Notification;Hello \${app_usersNode?.full_name}",
                "functionType" => "SmartMsg",
                "basePath"=>"../logicControl"
            ],

            "credit-card: Request Payment" => [
                "fe" => "requestUserPayment('')",
                "be" => "requestUserPayment()",
                "file" => "create-payment-request",
                "funName" => "requestUserPayment",
                "destTable" => "app_users",
                "logicFlow" => "Create payment request for \${app_usersNode?.full_name},payer_phone:phone_number,payer_email:email_address,related_record_id:record_id,payer_name:full_name|Payment Request",
                "functionType" => "SmartPay",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Activate Account" => [
                "fe" => "activateAccount('record_id')",
                "be" => "activateAccount()",
                "file" => "activate-account",
                "funName" => "activateAccount",
                "destTable" => "app_users",
                "logicFlow" => "Activate user account,account_status|Active",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "pause-circle: Suspend Account" => [
                "fe" => "suspendAccount('record_id')",
                "be" => "suspendAccount()",
                "file" => "suspend-account",
                "funName" => "suspendAccount",
                "destTable" => "app_users",
                "logicFlow" => "Suspend user account,account_status|Suspended",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "envelope: Verify Email" => [
                "fe" => "verifyEmail('record_id')",
                "be" => "verifyEmail()",
                "file" => "verify-email",
                "funName" => "verifyEmail",
                "destTable" => "app_users",
                "logicFlow" => "Verify email,email_verified|Yes",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "phone: Verify Phone" => [
                "fe" => "verifyPhone('record_id')",
                "be" => "verifyPhone()",
                "file" => "verify-phone",
                "funName" => "verifyPhone",
                "destTable" => "app_users",
                "logicFlow" => "Verify phone,phone_verified|Yes",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "wallet: Create Wallet" => [
                "fe" => "createWallet('record_id')",
                "be" => "createWallet()",
                "file" => "create-wallet",
                "funName" => "createWallet",
                "destTable" => "wallets",
                "logicFlow" => "Create wallet for {{full_name}},app_users:record_id|user_id:record_id",
                "functionType" => "DataMapAdd",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "check-circle: Active Users" => [
                "fe" => "filterActiveUsers('Active')",
                "be" => "filterActiveUsers()",
                "file" => "active-users",
                "funName" => "filterActiveUsers",
                "destTable" => "app_users",
                "logicFlow" => "account_status,Active",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

            "pause-circle: Suspended Users" => [
                "fe" => "filterSuspendedUsers('Suspended')",
                "be" => "filterSuspendedUsers()",
                "file" => "suspended-users",
                "funName" => "filterSuspendedUsers",
                "destTable" => "app_users",
                "logicFlow" => "account_status,Suspended",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

    "wallets"=>[

        "profile"=>[

            "plus-circle: Deposit Funds" => [
                "fe" => "depositFunds('record_id')",
                "be" => "depositFunds()",
                "file" => "deposit-funds",
                "funName" => "depositFunds",
                "destTable" => "transactions",
                "logicFlow" => "Create deposit transaction,wallets:record_id|source_wallet_id:record_id",
                "functionType" => "DataMapAdd",
                "basePath"=>"../logicControl"
            ],

            "minus-circle: Withdraw Funds" => [
                "fe" => "withdrawFunds('record_id')",
                "be" => "withdrawFunds()",
                "file" => "withdraw-funds",
                "funName" => "withdrawFunds",
                "destTable" => "transactions",
                "logicFlow" => "Create withdrawal transaction,wallets:record_id|source_wallet_id:record_id",
                "functionType" => "DataMapAdd",
                "basePath"=>"../logicControl"
            ],

            "exchange: Transfer Funds" => [
                "fe" => "transferFunds('record_id')",
                "be" => "transferFunds()",
                "file" => "transfer-funds",
                "funName" => "transferFunds",
                "destTable" => "transactions",
                "logicFlow" => "Create transfer transaction,wallets:record_id|source_wallet_id:record_id",
                "functionType" => "DataMapAdd",
                "basePath"=>"../logicControl"
            ],

            "lock: Freeze Wallet" => [
                "fe" => "freezeWallet('record_id')",
                "be" => "freezeWallet()",
                "file" => "freeze-wallet",
                "funName" => "freezeWallet",
                "destTable" => "wallets",
                "logicFlow" => "Freeze wallet,wallet_status|Frozen",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "unlock: Activate Wallet" => [
                "fe" => "activateWallet('record_id')",
                "be" => "activateWallet()",
                "file" => "activate-wallet",
                "funName" => "activateWallet",
                "destTable" => "wallets",
                "logicFlow" => "Activate wallet,wallet_status|Active",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "wallet: Active Wallets" => [
                "fe" => "filterActiveWallets('Active')",
                "be" => "filterActiveWallets()",
                "file" => "active-wallets",
                "funName" => "filterActiveWallets",
                "destTable" => "wallets",
                "logicFlow" => "wallet_status,Active",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

            "lock: Frozen Wallets" => [
                "fe" => "filterFrozenWallets('Frozen')",
                "be" => "filterFrozenWallets()",
                "file" => "frozen-wallets",
                "funName" => "filterFrozenWallets",
                "destTable" => "wallets",
                "logicFlow" => "wallet_status,Frozen",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

    "transactions"=>[

        "profile"=>[

            "check-circle: Approve Transaction" => [
                "fe" => "approveTransaction('record_id')",
                "be" => "approveTransaction()",
                "file" => "approve-transaction",
                "funName" => "approveTransaction",
                "destTable" => "transactions",
                "logicFlow" => "Approve transaction,transaction_status|Approved",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "x-circle: Reject Transaction" => [
                "fe" => "rejectTransaction('record_id')",
                "be" => "rejectTransaction()",
                "file" => "reject-transaction",
                "funName" => "rejectTransaction",
                "destTable" => "transactions",
                "logicFlow" => "Reject transaction,transaction_status|Rejected",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "badge-check: Mark Completed" => [
                "fe" => "completeTransaction('record_id')",
                "be" => "completeTransaction()",
                "file" => "mark-completed",
                "funName" => "completeTransaction",
                "destTable" => "transactions",
                "logicFlow" => "Complete transaction,transaction_status|Completed",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "send: Send Receipt" => [
                "fe" => "sendTransactionReceipt('')",
                "be" => "sendTransactionReceipt()",
                "file" => "send-receipt",
                "funName" => "sendTransactionReceipt",
                "destTable" => "transactions",
                "logicFlow" => "Send receipt,tel:user_phone,email:user_email,record_id:record_id|Transaction Receipt;Your transaction has been processed.",
                "functionType" => "SmartMsg",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "clock: Pending Transactions" => [
                "fe" => "filterPendingTransactions('Pending')",
                "be" => "filterPendingTransactions()",
                "file" => "pending-transactions",
                "funName" => "filterPendingTransactions",
                "destTable" => "transactions",
                "logicFlow" => "transaction_status,Pending",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Completed Transactions" => [
                "fe" => "filterCompletedTransactions('Completed')",
                "be" => "filterCompletedTransactions()",
                "file" => "completed-transactions",
                "funName" => "filterCompletedTransactions",
                "destTable" => "transactions",
                "logicFlow" => "transaction_status,Completed",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

            "x-circle: Failed Transactions" => [
                "fe" => "filterFailedTransactions('Failed')",
                "be" => "filterFailedTransactions()",
                "file" => "failed-transactions",
                "funName" => "filterFailedTransactions",
                "destTable" => "transactions",
                "logicFlow" => "transaction_status,Failed",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

    "smart_payment_requests"=>[

        "profile"=>[

            "send: Send Payment Request" => [
                "fe" => "sendPaymentRequest('')",
                "be" => "sendPaymentRequest()",
                "file" => "send-request",
                "funName" => "sendPaymentRequest",
                "destTable" => "smart_payment_requests",
                "logicFlow" => "Send payment request,payer_phone:payer_phone,payer_email:payer_email,related_record_id:related_record_id,payer_name:payer_name",
                "functionType" => "SmartPay",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Mark Paid" => [
                "fe" => "markRequestPaid('record_id')",
                "be" => "markRequestPaid()",
                "file" => "mark-paid",
                "funName" => "markRequestPaid",
                "destTable" => "smart_payment_requests",
                "logicFlow" => "Request paid,request_status|Paid",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

            "clock: Mark Expired" => [
                "fe" => "markRequestExpired('record_id')",
                "be" => "markRequestExpired()",
                "file" => "mark-expired",
                "funName" => "markRequestExpired",
                "destTable" => "smart_payment_requests",
                "logicFlow" => "Request expired,request_status|Expired",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "clock: Pending Requests" => [
                "fe" => "filterPendingRequests('Pending')",
                "be" => "filterPendingRequests()",
                "file" => "pending-requests",
                "funName" => "filterPendingRequests",
                "destTable" => "smart_payment_requests",
                "logicFlow" => "request_status,Pending",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

    "smart_payments"=>[

        "profile"=>[

            "send: Send Receipt" => [
                "fe" => "sendPaymentReceipt('')",
                "be" => "sendPaymentReceipt()",
                "file" => "send-receipt",
                "funName" => "sendPaymentReceipt",
                "destTable" => "smart_payments",
                "logicFlow" => "Send receipt,tel:payer_phone,email:payer_email,record_id:related_record_id,name:payer_name|Payment Receipt;Thank you for your payment.",
                "functionType" => "SmartMsg",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Confirm Payment" => [
                "fe" => "confirmPayment('record_id')",
                "be" => "confirmPayment()",
                "file" => "confirm-payment",
                "funName" => "confirmPayment",
                "destTable" => "smart_payments",
                "logicFlow" => "Confirm payment,payment_status|Paid",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "x-circle: Failed Payments" => [
                "fe" => "filterFailedPayments('Failed')",
                "be" => "filterFailedPayments()",
                "file" => "failed-payments",
                "funName" => "filterFailedPayments",
                "destTable" => "smart_payments",
                "logicFlow" => "payment_status,Failed",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Successful Payments" => [
                "fe" => "filterSuccessfulPayments('Paid')",
                "be" => "filterSuccessfulPayments()",
                "file" => "successful-payments",
                "funName" => "filterSuccessfulPayments",
                "destTable" => "smart_payments",
                "logicFlow" => "payment_status,Paid",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

    "smart_messages"=>[

        "profile"=>[

            "send: Resend Message" => [
                "fe" => "resendMessage('')",
                "be" => "resendMessage()",
                "file" => "resend-message",
                "funName" => "resendMessage",
                "destTable" => "smart_messages",
                "logicFlow" => "Resend message,tel:recipient_phone,email:recipient_email,record_id:related_record_id,name:recipient_name|\${smart_messagesNode?.message_subject};\${smart_messagesNode?.message_content}",
                "functionType" => "SmartMsg",
                "basePath"=>"../logicControl"
            ],

            "check-circle: Mark Read" => [
                "fe" => "markMessageRead('record_id')",
                "be" => "markMessageRead()",
                "file" => "mark-read",
                "funName" => "markMessageRead",
                "destTable" => "smart_messages",
                "logicFlow" => "Mark message read,message_status|Read",
                "functionType" => "DataMapUpdate",
                "basePath"=>"../logicControl"
            ],

        ],

        "list"=>[

            "x-circle: Failed Messages" => [
                "fe" => "filterFailedMessages('Failed')",
                "be" => "filterFailedMessages()",
                "file" => "failed-messages",
                "funName" => "filterFailedMessages",
                "destTable" => "smart_messages",
                "logicFlow" => "delivery_status,Failed",
                "functionType" => "DataQueryCol",
                "basePath"=>"../logicControl"
            ],

        ],

    ],

];

?>