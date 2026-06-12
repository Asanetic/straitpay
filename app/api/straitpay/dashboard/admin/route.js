

import { mosyFlexSelect, toNum } from '../../../apiUtils/dataControl/dataUtils';
import { processAuthToken } from '../../../auth/authManager';

export async function GET(request)
{
    const { valid:isTokenValid, reason:tokenError, data:authData } =
        processAuthToken(request);

    if(!isTokenValid)
    {
        return Response.json(
        {
            status:'unauthorized',
            message:tokenError
        },
        {
            status:403
        });
    }

    const safeHiveSiteId =
        String(authData.hive_site_id)
        .replace(/'/g, "\\\\'");

    

const app_users_count_account_status_activeQ = {
    tbl:'app_users',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
    `)
};




const app_users_count_account_status_suspendedQ = {
    tbl:'app_users',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
    `)
};




const wallets_count_wallet_status_activeQ = {
    tbl:'wallets',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE wallets.hive_site_id='${safeHiveSiteId}'
    `)
};




const wallets_count_wallet_status_frozenQ = {
    tbl:'wallets',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE wallets.hive_site_id='${safeHiveSiteId}'
    `)
};




const transactions_count_transaction_status_pendingQ = {
    tbl:'transactions',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
    `)
};




const transactions_count_transaction_status_completedQ = {
    tbl:'transactions',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
    `)
};




const transactions_count_transaction_status_failedQ = {
    tbl:'transactions',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
    `)
};




const transactions_sum_amountQ = {
    tbl:'transactions',
    colstr:btoa(`COALESCE(SUM(amount),0) as value`),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
    `)
};




const smart_payment_requests_count_request_status_pendingQ = {
    tbl:'smart_payment_requests',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE smart_payment_requests.hive_site_id='${safeHiveSiteId}'
    `)
};




const smart_payments_sum_amount_paidQ = {
    tbl:'smart_payments',
    colstr:btoa(`COALESCE(SUM(amount_paid),0) as value`),
    q:btoa(`
        WHERE smart_payments.hive_site_id='${safeHiveSiteId}'
    `)
};




const smart_messages_count_delivery_status_deliveredQ = {
    tbl:'smart_messages',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
    `)
};




const smart_messages_count_delivery_status_failedQ = {
    tbl:'smart_messages',
    colstr:btoa(`COUNT(*) as value`),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
    `)
};




const user_status_breakdownQ = {
    tbl:'app_users',
    colstr:btoa(`
        account_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const user_registration_trendQ = {
    tbl:'app_users',
    colstr:btoa(`
        DATE_FORMAT(created_on, '%Y-%m') as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const users_by_countryQ = {
    tbl:'app_users',
    colstr:btoa(`
        country as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const preferred_currency_distributionQ = {
    tbl:'app_users',
    colstr:btoa(`
        preferred_currency as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE app_users.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const wallet_status_breakdownQ = {
    tbl:'wallets',
    colstr:btoa(`
        wallet_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE wallets.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const wallet_balances_by_currencyQ = {
    tbl:'wallets',
    colstr:btoa(`
        currency_code as label,
        COALESCE(SUM(wallet_balance),0) as value
    `),
    q:btoa(`
        WHERE wallets.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const wallet_count_by_currencyQ = {
    tbl:'wallets',
    colstr:btoa(`
        currency_code as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE wallets.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const transaction_typesQ = {
    tbl:'transactions',
    colstr:btoa(`
        transaction_type as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const transaction_status_breakdownQ = {
    tbl:'transactions',
    colstr:btoa(`
        transaction_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const monthly_transaction_volumeQ = {
    tbl:'transactions',
    colstr:btoa(`
        DATE_FORMAT(created_on, '%Y-%m') as label,
        COALESCE(SUM(amount),0) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const monthly_transaction_countQ = {
    tbl:'transactions',
    colstr:btoa(`
        DATE_FORMAT(created_on, '%Y-%m') as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const volume_by_source_currencyQ = {
    tbl:'transactions',
    colstr:btoa(`
        source_currency as label,
        COALESCE(SUM(amount),0) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const volume_by_destination_currencyQ = {
    tbl:'transactions',
    colstr:btoa(`
        destination_currency as label,
        COALESCE(SUM(converted_amount),0) as value
    `),
    q:btoa(`
        WHERE transactions.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const payment_request_statusQ = {
    tbl:'smart_payment_requests',
    colstr:btoa(`
        request_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_payment_requests.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const payment_requests_trendQ = {
    tbl:'smart_payment_requests',
    colstr:btoa(`
        DATE_FORMAT(created_on, '%Y-%m') as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_payment_requests.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const monthly_payments_receivedQ = {
    tbl:'smart_payments',
    colstr:btoa(`
        DATE_FORMAT(payment_date, '%Y-%m') as label,
        COALESCE(SUM(amount_paid),0) as value
    `),
    q:btoa(`
        WHERE smart_payments.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const payments_by_methodQ = {
    tbl:'smart_payments',
    colstr:btoa(`
        payment_method as label,
        COALESCE(SUM(amount_paid),0) as value
    `),
    q:btoa(`
        WHERE smart_payments.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const payments_by_channelQ = {
    tbl:'smart_payments',
    colstr:btoa(`
        payment_channel as label,
        COALESCE(SUM(amount_paid),0) as value
    `),
    q:btoa(`
        WHERE smart_payments.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const payments_by_currencyQ = {
    tbl:'smart_payments',
    colstr:btoa(`
        currency as label,
        COALESCE(SUM(amount_paid),0) as value
    `),
    q:btoa(`
        WHERE smart_payments.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const messages_by_channelQ = {
    tbl:'smart_messages',
    colstr:btoa(`
        message_channel as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const message_delivery_statusQ = {
    tbl:'smart_messages',
    colstr:btoa(`
        delivery_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};




const messages_sent_trendQ = {
    tbl:'smart_messages',
    colstr:btoa(`
        DATE_FORMAT(created_on, '%Y-%m') as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY label ASC

    `)
};




const message_status_overviewQ = {
    tbl:'smart_messages',
    colstr:btoa(`
        message_status as label,
        COUNT(*) as value
    `),
    q:btoa(`
        WHERE smart_messages.hive_site_id='${safeHiveSiteId}'
        
GROUP BY label
ORDER BY value DESC

    `)
};



    const [
        app_users_count_account_status_activeRes,
app_users_count_account_status_suspendedRes,
wallets_count_wallet_status_activeRes,
wallets_count_wallet_status_frozenRes,
transactions_count_transaction_status_pendingRes,
transactions_count_transaction_status_completedRes,
transactions_count_transaction_status_failedRes,
transactions_sum_amountRes,
smart_payment_requests_count_request_status_pendingRes,
smart_payments_sum_amount_paidRes,
smart_messages_count_delivery_status_deliveredRes,
smart_messages_count_delivery_status_failedRes,
user_status_breakdownRes,
user_registration_trendRes,
users_by_countryRes,
preferred_currency_distributionRes,
wallet_status_breakdownRes,
wallet_balances_by_currencyRes,
wallet_count_by_currencyRes,
transaction_typesRes,
transaction_status_breakdownRes,
monthly_transaction_volumeRes,
monthly_transaction_countRes,
volume_by_source_currencyRes,
volume_by_destination_currencyRes,
payment_request_statusRes,
payment_requests_trendRes,
monthly_payments_receivedRes,
payments_by_methodRes,
payments_by_channelRes,
payments_by_currencyRes,
messages_by_channelRes,
message_delivery_statusRes,
messages_sent_trendRes,
message_status_overviewRes
    ] = await Promise.all([
        mosyFlexSelect(app_users_count_account_status_activeQ),
mosyFlexSelect(app_users_count_account_status_suspendedQ),
mosyFlexSelect(wallets_count_wallet_status_activeQ),
mosyFlexSelect(wallets_count_wallet_status_frozenQ),
mosyFlexSelect(transactions_count_transaction_status_pendingQ),
mosyFlexSelect(transactions_count_transaction_status_completedQ),
mosyFlexSelect(transactions_count_transaction_status_failedQ),
mosyFlexSelect(transactions_sum_amountQ),
mosyFlexSelect(smart_payment_requests_count_request_status_pendingQ),
mosyFlexSelect(smart_payments_sum_amount_paidQ),
mosyFlexSelect(smart_messages_count_delivery_status_deliveredQ),
mosyFlexSelect(smart_messages_count_delivery_status_failedQ),
mosyFlexSelect(user_status_breakdownQ),
mosyFlexSelect(user_registration_trendQ),
mosyFlexSelect(users_by_countryQ),
mosyFlexSelect(preferred_currency_distributionQ),
mosyFlexSelect(wallet_status_breakdownQ),
mosyFlexSelect(wallet_balances_by_currencyQ),
mosyFlexSelect(wallet_count_by_currencyQ),
mosyFlexSelect(transaction_typesQ),
mosyFlexSelect(transaction_status_breakdownQ),
mosyFlexSelect(monthly_transaction_volumeQ),
mosyFlexSelect(monthly_transaction_countQ),
mosyFlexSelect(volume_by_source_currencyQ),
mosyFlexSelect(volume_by_destination_currencyQ),
mosyFlexSelect(payment_request_statusQ),
mosyFlexSelect(payment_requests_trendQ),
mosyFlexSelect(monthly_payments_receivedQ),
mosyFlexSelect(payments_by_methodQ),
mosyFlexSelect(payments_by_channelQ),
mosyFlexSelect(payments_by_currencyQ),
mosyFlexSelect(messages_by_channelQ),
mosyFlexSelect(message_delivery_statusQ),
mosyFlexSelect(messages_sent_trendQ),
mosyFlexSelect(message_status_overviewQ)
    ]);

    const cardsData = [
        

{
    title:'Active Users',
    value:`${toNum(app_users_count_account_status_activeRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaUsers'
}

,

{
    title:'Suspended Users',
    value:`${toNum(app_users_count_account_status_suspendedRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaUserTimes'
}

,

{
    title:'Active Wallets',
    value:`${toNum(wallets_count_wallet_status_activeRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaWallet'
}

,

{
    title:'Frozen Wallets',
    value:`${toNum(wallets_count_wallet_status_frozenRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaLock'
}

,

{
    title:'Pending Transactions',
    value:`${toNum(transactions_count_transaction_status_pendingRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaClock'
}

,

{
    title:'Completed Transactions',
    value:`${toNum(transactions_count_transaction_status_completedRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaCheckCircle'
}

,

{
    title:'Failed Transactions',
    value:`${toNum(transactions_count_transaction_status_failedRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaTimesCircle'
}

,

{
    title:'Transaction Volume',
    value:`${toNum(transactions_sum_amountRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaExchangeAlt'
}

,

{
    title:'Pending Payment Requests',
    value:`${toNum(smart_payment_requests_count_request_status_pendingRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaMoneyCheck'
}

,

{
    title:'Total Payments Received',
    value:`${toNum(smart_payments_sum_amount_paidRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaMoneyBillWave'
}

,

{
    title:'Delivered Messages',
    value:`${toNum(smart_messages_count_delivery_status_deliveredRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaEnvelopeOpen'
}

,

{
    title:'Failed Messages',
    value:`${toNum(smart_messages_count_delivery_status_failedRes?.data?.[0]?.value || 0, 0)}`,
    percentage:'',
    icon:'FaExclamationTriangle'
}


    ];

    const chartData = [
        

{
    title:'User Status Breakdown',
    chartType:'pie',
    dataKey:'label',
    data:user_status_breakdownRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'User Registration Trend',
    chartType:'line',
    dataKey:'label',
    data:user_registration_trendRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Users By Country',
    chartType:'bar',
    dataKey:'label',
    data:users_by_countryRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Preferred Currency Distribution',
    chartType:'bar',
    dataKey:'label',
    data:preferred_currency_distributionRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Wallet Status Breakdown',
    chartType:'pie',
    dataKey:'label',
    data:wallet_status_breakdownRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Wallet Balances By Currency',
    chartType:'bar',
    dataKey:'label',
    data:wallet_balances_by_currencyRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Wallet Count By Currency',
    chartType:'bar',
    dataKey:'label',
    data:wallet_count_by_currencyRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Transaction Types',
    chartType:'pie',
    dataKey:'label',
    data:transaction_typesRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Transaction Status Breakdown',
    chartType:'pie',
    dataKey:'label',
    data:transaction_status_breakdownRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Monthly Transaction Volume',
    chartType:'line',
    dataKey:'label',
    data:monthly_transaction_volumeRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Monthly Transaction Count',
    chartType:'line',
    dataKey:'label',
    data:monthly_transaction_countRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Volume By Source Currency',
    chartType:'bar',
    dataKey:'label',
    data:volume_by_source_currencyRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Volume By Destination Currency',
    chartType:'bar',
    dataKey:'label',
    data:volume_by_destination_currencyRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Payment Request Status',
    chartType:'pie',
    dataKey:'label',
    data:payment_request_statusRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Payment Requests Trend',
    chartType:'line',
    dataKey:'label',
    data:payment_requests_trendRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Monthly Payments Received',
    chartType:'line',
    dataKey:'label',
    data:monthly_payments_receivedRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Payments By Method',
    chartType:'pie',
    dataKey:'label',
    data:payments_by_methodRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Payments By Channel',
    chartType:'pie',
    dataKey:'label',
    data:payments_by_channelRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Payments By Currency',
    chartType:'bar',
    dataKey:'label',
    data:payments_by_currencyRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Messages By Channel',
    chartType:'pie',
    dataKey:'label',
    data:messages_by_channelRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Message Delivery Status',
    chartType:'pie',
    dataKey:'label',
    data:message_delivery_statusRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Messages Sent Trend',
    chartType:'line',
    dataKey:'label',
    data:messages_sent_trendRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}

,

{
    title:'Message Status Overview',
    chartType:'bar',
    dataKey:'label',
    data:message_status_overviewRes?.data ?? [],
    series:[
        {
            key:'value',
            color:'#661238',
            name:'Value'
        }
    ],
    height:350,
    containerClass:'col-md-6'}


    ];

    const gridData = [
        
    ];

    return Response.json(
    {
        status:'success',
        message:'Dashboard ready!',
        cards_data:cardsData,
        chart_data:chartData,
        grid_data:gridData
    });

}

