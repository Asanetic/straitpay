

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View User Wallets */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_user_wallets_profile_action_btn"
    label="View User Wallets"
    icon="list"

    onClick={()=>{

        viewWallets({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Transaction History */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_transaction_history_profile_action_btn"
    label="View Transaction History"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Payment Requests */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_payment_requests_profile_action_btn"
    label="View Payment Requests"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Payments */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_payments_profile_action_btn"
    label="View Payments"
    icon="list"

    onClick={()=>{

        viewSmartPayments({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Message History */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_message_history_profile_action_btn"
    label="View Message History"
    icon="list"

    onClick={()=>{

        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View Transaction */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_transaction_profile_action_btn"
    label="View Transaction"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View Payment Request */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_payment_request_profile_action_btn"
    label="View Payment Request"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View Payments */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_payments_profile_action_btn"
    label="View Payments"
    icon="list"

    onClick={()=>{

        viewSmartPayments({childCol:`requestReference`,parentColVal:smart_payment_requestsNode.request_reference,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View Messages */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_messages_profile_action_btn"
    label="View Messages"
    icon="list"

    onClick={()=>{

        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : list : View Request Details */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="view_request_details_profile_action_btn"
    label="View Request Details"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`requestReference`,parentColVal:smart_paymentsNode.request_reference,parentName:smart_paymentsNode.payment_reference})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_paymentsNode.related_record_id,parentName:smart_paymentsNode.payment_reference})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:transactionsNode.user_id,parentName:transactionsNode.transaction_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : list : View Destination Wallet */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="view_destination_wallet_profile_action_btn"
    label="View Destination Wallet"
    icon="list"

    onClick={()=>{

        viewWallets({childCol:`recordId`,parentColVal:transactionsNode.destination_wallet_id,parentName:transactionsNode.transaction_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:walletsNode.user_id,parentName:walletsNode.wallet_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : list : View Incoming Transactions */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="view_incoming_transactions_profile_action_btn"
    label="View Incoming Transactions"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`destinationWalletId`,parentColVal:walletsNode.record_id,parentName:walletsNode.wallet_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : send: Send Message */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_SmartMsg_sendUserMessage_btn"
    label="Send Message"
    icon="send"

    onClick={()=>{

        sendUserMessage({

            profileDataNode:
            {
                tel : app_usersNode?.phone_number,
email : app_usersNode?.email_address,
record_id : app_usersNode?.record_id,
name : app_usersNode?.full_name,

            },

            uiOptions:
            {
                title:`Send message to ${app_usersNode?.full_name}`,
                modalTitle:`Send message`,
                subject:`Account Notification`,
                message:`Hello ${app_usersNode?.full_name}`
            }

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : credit-card: Request Payment */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_SmartMsg_requestUserPayment_btn"
    label="Request Payment"
    icon="credit-card"

    onClick={()=>{

        requestUserPayment({

            requestData:
            {
                payer_phone : app_usersNode?.phone_number,
payer_email : app_usersNode?.email_address,
related_record_id : app_usersNode?.record_id,
payer_name : app_usersNode?.full_name,

            },

            title:`Create payment request for ${app_usersNode?.full_name}`

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : check-circle: Activate Account */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMap_activateAccount_btn"
    label="Activate Account"
    icon="check-circle"

    onClick={()=>{

        activateAccount({

            title: `Activate user account`,

            component: AppUsersProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "app_users",

            destTable: "app_users",

            fieldsetstr: 'account_status|Active',

            profileDataNode: app_usersNode,

            dataInterpreter: InteprateAppUsersEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : pause-circle: Suspend Account */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMap_suspendAccount_btn"
    label="Suspend Account"
    icon="pause-circle"

    onClick={()=>{

        suspendAccount({

            title: `Suspend user account`,

            component: AppUsersProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "app_users",

            destTable: "app_users",

            fieldsetstr: 'account_status|Suspended',

            profileDataNode: app_usersNode,

            dataInterpreter: InteprateAppUsersEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : envelope: Verify Email */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMap_verifyEmail_btn"
    label="Verify Email"
    icon="envelope"

    onClick={()=>{

        verifyEmail({

            title: `Verify email`,

            component: AppUsersProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "app_users",

            destTable: "app_users",

            fieldsetstr: 'email_verified|Yes',

            profileDataNode: app_usersNode,

            dataInterpreter: InteprateAppUsersEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : phone: Verify Phone */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMap_verifyPhone_btn"
    label="Verify Phone"
    icon="phone"

    onClick={()=>{

        verifyPhone({

            title: `Verify phone`,

            component: AppUsersProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "app_users",

            destTable: "app_users",

            fieldsetstr: 'phone_verified|Yes',

            profileDataNode: app_usersNode,

            dataInterpreter: InteprateAppUsersEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : wallet: Create Wallet */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMap_createWallet_btn"
    label="Create Wallet"
    icon="wallet"

    onClick={()=>{

        createWallet({

            title: `Create wallet for {{full_name}}`,

            component: WalletsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "app_users",

            destTable: "wallets",

            fieldsetstr: "app_users:record_id|user_id:record_id",

            profileDataNode: app_usersNode,

            dataInterpreter: InteprateAppUsersEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View User Wallets */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_user_wallets_profile_action_btn"
    label="View User Wallets"
    icon="list"

    onClick={()=>{

        viewWallets({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Transaction History */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_transaction_history_profile_action_btn"
    label="View Transaction History"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Payment Requests */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_payment_requests_profile_action_btn"
    label="View Payment Requests"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Payments */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_payments_profile_action_btn"
    label="View Payments"
    icon="list"

    onClick={()=>{

        viewSmartPayments({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : list : View Message History */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="view_message_history_profile_action_btn"
    label="View Message History"
    icon="list"

    onClick={()=>{

        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : check-circle: Active Users */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMapQCol_filterActiveUsers_btn"
    label="Active Users"
    icon="check-circle"

    onClick={()=>{

        filterActiveUsers({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "account_status",

            colVal: "Active",

            tableName: "app_users",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : app_users */
/* BUTTON        : pause-circle: Suspended Users */
/* ====================================================== */


<MosyActionButton
    source="AppUsersProfile"
    action="app_users_DataMapQCol_filterSuspendedUsers_btn"
    label="Suspended Users"
    icon="pause-circle"

    onClick={()=>{

        filterSuspendedUsers({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "account_status",

            colVal: "Suspended",

            tableName: "app_users",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : send: Resend Message */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="smart_messages_SmartMsg_resendMessage_btn"
    label="Resend Message"
    icon="send"

    onClick={()=>{

        resendMessage({

            profileDataNode:
            {
                tel : smart_messagesNode?.recipient_phone,
email : smart_messagesNode?.recipient_email,
record_id : smart_messagesNode?.related_record_id,
name : smart_messagesNode?.recipient_name,

            },

            uiOptions:
            {
                title:`Resend message`,
                modalTitle:`${smart_messagesNode?.message_subject}`,
                subject:`${smart_messagesNode?.message_content}`,
                message:``
            }

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : check-circle: Mark Read */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="smart_messages_DataMap_markMessageRead_btn"
    label="Mark Read"
    icon="check-circle"

    onClick={()=>{

        markMessageRead({

            title: `Mark message read`,

            component: SmartMessagesProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "smart_messages",

            destTable: "smart_messages",

            fieldsetstr: 'message_status|Read',

            profileDataNode: smart_messagesNode,

            dataInterpreter: InteprateSmartMessagesEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View Transaction */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_transaction_profile_action_btn"
    label="View Transaction"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : list : View Payment Request */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="view_payment_request_profile_action_btn"
    label="View Payment Request"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_messages */
/* BUTTON        : x-circle: Failed Messages */
/* ====================================================== */


<MosyActionButton
    source="SmartMessagesProfile"
    action="smart_messages_DataMapQCol_filterFailedMessages_btn"
    label="Failed Messages"
    icon="x-circle"

    onClick={()=>{

        filterFailedMessages({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "delivery_status",

            colVal: "Failed",

            tableName: "smart_messages",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : send: Send Payment Request */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="smart_payment_requests_SmartMsg_sendPaymentRequest_btn"
    label="Send Payment Request"
    icon="send"

    onClick={()=>{

        sendPaymentRequest({

            requestData:
            {
                payer_phone : smart_payment_requestsNode?.payer_phone,
payer_email : smart_payment_requestsNode?.payer_email,
related_record_id : smart_payment_requestsNode?.related_record_id,
payer_name : smart_payment_requestsNode?.payer_name,

            },

            title:`Send payment request`

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : check-circle: Mark Paid */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="smart_payment_requests_DataMap_markRequestPaid_btn"
    label="Mark Paid"
    icon="check-circle"

    onClick={()=>{

        markRequestPaid({

            title: `Request paid`,

            component: SmartPaymentRequestsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "smart_payment_requests",

            destTable: "smart_payment_requests",

            fieldsetstr: 'request_status|Paid',

            profileDataNode: smart_payment_requestsNode,

            dataInterpreter: InteprateSmartPaymentRequestsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : clock: Mark Expired */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="smart_payment_requests_DataMap_markRequestExpired_btn"
    label="Mark Expired"
    icon="clock"

    onClick={()=>{

        markRequestExpired({

            title: `Request expired`,

            component: SmartPaymentRequestsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "smart_payment_requests",

            destTable: "smart_payment_requests",

            fieldsetstr: 'request_status|Expired',

            profileDataNode: smart_payment_requestsNode,

            dataInterpreter: InteprateSmartPaymentRequestsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View Payments */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_payments_profile_action_btn"
    label="View Payments"
    icon="list"

    onClick={()=>{

        viewSmartPayments({childCol:`requestReference`,parentColVal:smart_payment_requestsNode.request_reference,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : list : View Messages */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="view_messages_profile_action_btn"
    label="View Messages"
    icon="list"

    onClick={()=>{

        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payment_requests */
/* BUTTON        : clock: Pending Requests */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentRequestsProfile"
    action="smart_payment_requests_DataMapQCol_filterPendingRequests_btn"
    label="Pending Requests"
    icon="clock"

    onClick={()=>{

        filterPendingRequests({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "request_status",

            colVal: "Pending",

            tableName: "smart_payment_requests",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : send: Send Receipt */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="smart_payments_SmartMsg_sendPaymentReceipt_btn"
    label="Send Receipt"
    icon="send"

    onClick={()=>{

        sendPaymentReceipt({

            profileDataNode:
            {
                tel : smart_paymentsNode?.payer_phone,
email : smart_paymentsNode?.payer_email,
record_id : smart_paymentsNode?.related_record_id,
name : smart_paymentsNode?.payer_name,

            },

            uiOptions:
            {
                title:`Send receipt`,
                modalTitle:`Payment Receipt`,
                subject:`Thank you for your payment.`,
                message:``
            }

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : check-circle: Confirm Payment */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="smart_payments_DataMap_confirmPayment_btn"
    label="Confirm Payment"
    icon="check-circle"

    onClick={()=>{

        confirmPayment({

            title: `Confirm payment`,

            component: SmartPaymentsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "smart_payments",

            destTable: "smart_payments",

            fieldsetstr: 'payment_status|Paid',

            profileDataNode: smart_paymentsNode,

            dataInterpreter: InteprateSmartPaymentsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : list : View Request Details */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="view_request_details_profile_action_btn"
    label="View Request Details"
    icon="list"

    onClick={()=>{

        viewSmartPaymentRequests({childCol:`requestReference`,parentColVal:smart_paymentsNode.request_reference,parentName:smart_paymentsNode.payment_reference})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:smart_paymentsNode.related_record_id,parentName:smart_paymentsNode.payment_reference})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : x-circle: Failed Payments */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="smart_payments_DataMapQCol_filterFailedPayments_btn"
    label="Failed Payments"
    icon="x-circle"

    onClick={()=>{

        filterFailedPayments({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "payment_status",

            colVal: "Failed",

            tableName: "smart_payments",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : smart_payments */
/* BUTTON        : check-circle: Successful Payments */
/* ====================================================== */


<MosyActionButton
    source="SmartPaymentsProfile"
    action="smart_payments_DataMapQCol_filterSuccessfulPayments_btn"
    label="Successful Payments"
    icon="check-circle"

    onClick={()=>{

        filterSuccessfulPayments({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "payment_status",

            colVal: "Paid",

            tableName: "smart_payments",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : check-circle: Approve Transaction */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMap_approveTransaction_btn"
    label="Approve Transaction"
    icon="check-circle"

    onClick={()=>{

        approveTransaction({

            title: `Approve transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "transactions",

            destTable: "transactions",

            fieldsetstr: 'transaction_status|Approved',

            profileDataNode: transactionsNode,

            dataInterpreter: InteprateTransactionsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : x-circle: Reject Transaction */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMap_rejectTransaction_btn"
    label="Reject Transaction"
    icon="x-circle"

    onClick={()=>{

        rejectTransaction({

            title: `Reject transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "transactions",

            destTable: "transactions",

            fieldsetstr: 'transaction_status|Rejected',

            profileDataNode: transactionsNode,

            dataInterpreter: InteprateTransactionsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : badge-check: Mark Completed */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMap_completeTransaction_btn"
    label="Mark Completed"
    icon="badge-check"

    onClick={()=>{

        completeTransaction({

            title: `Complete transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "transactions",

            destTable: "transactions",

            fieldsetstr: 'transaction_status|Completed',

            profileDataNode: transactionsNode,

            dataInterpreter: InteprateTransactionsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : send: Send Receipt */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_SmartMsg_sendTransactionReceipt_btn"
    label="Send Receipt"
    icon="send"

    onClick={()=>{

        sendTransactionReceipt({

            profileDataNode:
            {
                tel : transactionsNode?.user_phone,
email : transactionsNode?.user_email,
record_id : transactionsNode?.record_id,

            },

            uiOptions:
            {
                title:`Send receipt`,
                modalTitle:`Transaction Receipt`,
                subject:`Your transaction has been processed.`,
                message:``
            }

        });

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:transactionsNode.user_id,parentName:transactionsNode.transaction_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : list : View Destination Wallet */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="view_destination_wallet_profile_action_btn"
    label="View Destination Wallet"
    icon="list"

    onClick={()=>{

        viewWallets({childCol:`recordId`,parentColVal:transactionsNode.destination_wallet_id,parentName:transactionsNode.transaction_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : clock: Pending Transactions */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMapQCol_filterPendingTransactions_btn"
    label="Pending Transactions"
    icon="clock"

    onClick={()=>{

        filterPendingTransactions({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "transaction_status",

            colVal: "Pending",

            tableName: "transactions",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : check-circle: Completed Transactions */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMapQCol_filterCompletedTransactions_btn"
    label="Completed Transactions"
    icon="check-circle"

    onClick={()=>{

        filterCompletedTransactions({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "transaction_status",

            colVal: "Completed",

            tableName: "transactions",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : transactions */
/* BUTTON        : x-circle: Failed Transactions */
/* ====================================================== */


<MosyActionButton
    source="TransactionsProfile"
    action="transactions_DataMapQCol_filterFailedTransactions_btn"
    label="Failed Transactions"
    icon="x-circle"

    onClick={()=>{

        filterFailedTransactions({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "transaction_status",

            colVal: "Failed",

            tableName: "transactions",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : plus-circle: Deposit Funds */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMap_depositFunds_btn"
    label="Deposit Funds"
    icon="plus-circle"

    onClick={()=>{

        depositFunds({

            title: `Create deposit transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "wallets",

            destTable: "transactions",

            fieldsetstr: "wallets:record_id|source_wallet_id:record_id",

            profileDataNode: walletsNode,

            dataInterpreter: InteprateWalletsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : minus-circle: Withdraw Funds */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMap_withdrawFunds_btn"
    label="Withdraw Funds"
    icon="minus-circle"

    onClick={()=>{

        withdrawFunds({

            title: `Create withdrawal transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "wallets",

            destTable: "transactions",

            fieldsetstr: "wallets:record_id|source_wallet_id:record_id",

            profileDataNode: walletsNode,

            dataInterpreter: InteprateWalletsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : exchange: Transfer Funds */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMap_transferFunds_btn"
    label="Transfer Funds"
    icon="exchange"

    onClick={()=>{

        transferFunds({

            title: `Create transfer transaction`,

            component: TransactionsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "wallets",

            destTable: "transactions",

            fieldsetstr: "wallets:record_id|source_wallet_id:record_id",

            profileDataNode: walletsNode,

            dataInterpreter: InteprateWalletsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : lock: Freeze Wallet */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMap_freezeWallet_btn"
    label="Freeze Wallet"
    icon="lock"

    onClick={()=>{

        freezeWallet({

            title: `Freeze wallet`,

            component: WalletsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "wallets",

            destTable: "wallets",

            fieldsetstr: 'wallet_status|Frozen',

            profileDataNode: walletsNode,

            dataInterpreter: InteprateWalletsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : unlock: Activate Wallet */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMap_activateWallet_btn"
    label="Activate Wallet"
    icon="unlock"

    onClick={()=>{

        activateWallet({

            title: `Activate wallet`,

            component: WalletsProfile,

            stateitemsetters: stateItemSetters,

            parentTable: "wallets",

            destTable: "wallets",

            fieldsetstr: 'wallet_status|Active',

            profileDataNode: walletsNode,

            dataInterpreter: InteprateWalletsEvent

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : list : View User Profile */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="view_user_profile_profile_action_btn"
    label="View User Profile"
    icon="list"

    onClick={()=>{

        viewAppUsers({childCol:`recordId`,parentColVal:walletsNode.user_id,parentName:walletsNode.wallet_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : list : View Incoming Transactions */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="view_incoming_transactions_profile_action_btn"
    label="View Incoming Transactions"
    icon="list"

    onClick={()=>{

        viewTransactions({childCol:`destinationWalletId`,parentColVal:walletsNode.record_id,parentName:walletsNode.wallet_number})

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : wallet: Active Wallets */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMapQCol_filterActiveWallets_btn"
    label="Active Wallets"
    icon="wallet"

    onClick={()=>{

        filterActiveWallets({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "wallet_status",

            colVal: "Active",

            tableName: "wallets",

        })

    }}
/>

/* ====================================================== */
/* PRIMARY TABLE : wallets */
/* BUTTON        : lock: Frozen Wallets */
/* ====================================================== */


<MosyActionButton
    source="WalletsProfile"
    action="wallets_DataMapQCol_filterFrozenWallets_btn"
    label="Frozen Wallets"
    icon="lock"

    onClick={()=>{

        filterFrozenWallets({

            customQueryStr : customQueryStr,

            stateItemSetters: stateItemSetters,

            colName: "wallet_status",

            colVal: "Frozen",

            tableName: "wallets",

        })

    }}
/>