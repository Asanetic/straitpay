
//utils 
import {base64Decode, mosyUploadFile, mosyDeleteFile, magicRandomStr , mosySecureSelect} from '../../../apiUtils/dataControl/dataUtils';

import { TransactionsBatchMutations } from './TransactionsBatchMutations';

//be gate keeper and auth 
import { mosyMutateQuery, mutateInputArray } from '../../beMonitor';

//role access control 
import { validateRoleAccess } from '../../validateRoleAccess';

import { processAuthToken } from '../../../auth/authManager';

import { AddTransactions, UpdateTransactions } from './TransactionsDbGateway';

export async function GET(request) {

  try {
    const { searchParams } = new URL(request.url);

    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(request);
     
    if (!isTokenValid) {
      return Response.json(
        { status: 'unauthorized', message: tokenError },
        { status: 403 }
      );
    }
    
    // -----------------------------
    // SIMPLE ROLE VALIDATION
    // -----------------------------
    const canSelect = validateRoleAccess({
      table: 'transactions',
      source: 'Transactions',
      action : 'select',
      role: 'view_transactions',
      authData
    });

    if (!canSelect.valid) {
      return Response.json({
        status: 'error',
        message: canSelect.message,
        data: []
      });
    }

    
    // transactions column DictionaryMap
  const TransactionsColumnDictionary={

    Node : "primkey", 
    NodeId : "record_id", 
    recordId : "record_id", 
    transactionNumber : "transaction_number", 
    userId : "user_id", 
    transactionType : "transaction_type", 
    sourceWalletId : "source_wallet_id", 
    destinationWalletId : "destination_wallet_id", 
    sourceCurrency : "source_currency", 
    destinationCurrency : "destination_currency", 
    amount : "amount", 
    exchangeRate : "exchange_rate", 
    convertedAmount : "converted_amount", 
    transactionFee : "transaction_fee", 
    referenceNumber : "reference_number", 
    transactionNotes : "transaction_notes", 
    transactionStatus : "transaction_status", 
    completedOn : "completed_on", 
    createdOn : "created_on", 
    createdAt : "created_at", 
    updatedAt : "updated_at", 

  }


    
    
    
    
   const result = await mosySecureSelect({
      table: `transactions`,
      recordIdColumn: `record_id`,
      dictionary: TransactionsColumnDictionary,
      searchParams,
      authData,
      batchMutations: TransactionsBatchMutations,
      defaultOrderColumn : `primkey`
    });

    return Response.json({
      status: 'success',
      message: 'Transactions data retrieved',
      ...result
    });
      
   
  } catch (err) {
    console.error('GET Transactions failed:', err);
    return Response.json(
      { status: 'error', message: err.message },
      { status: 500 }
    );
  }
}



export async function POST(TransactionsRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = TransactionsRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await TransactionsRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await TransactionsRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(TransactionsRequest);
     
    if (!isTokenValid) {
      return Response.json(
        { status: 'unauthorized', message: tokenError },
        { status: 403 }
      );
    }
    
    // -----------------------------
    // SIMPLE ROLE VALIDATION
    // -----------------------------
    const canPost = validateRoleAccess({
      table: 'transactions',
      source: 'Transactions',
      action : 'create',
      role: 'manage_transactions',
      authData
    });

    if (!canPost.valid) {
      return Response.json({
        status: 'error',
        message: canPost.message,
        data: []
      });
    }
    
    //generate Record id 
    const newId = magicRandomStr(7);

		
  
  //--- Begin  transactions inputs array ---// 
  const TransactionsInputsArr = {

    "transaction_number" : "?", 
    "user_id" : "?", 
    "transaction_type" : "?", 
    "source_wallet_id" : "?", 
    "destination_wallet_id" : "?", 
    "source_currency" : "?", 
    "destination_currency" : "?", 
    "amount" : "?", 
    "exchange_rate" : "?", 
    "converted_amount" : "?", 
    "transaction_fee" : "?", 
    "reference_number" : "?", 
    "transaction_notes" : "?", 
    "transaction_status" : "?", 
    "completed_on" : "?", 
    "created_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End transactions inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('transactions',TransactionsInputsArr, TransactionsRequest, newId, authData)

      
      mutatedDataArray.record_id = newId;
      
      // Insert into table Transactions
      const result = await AddTransactions(newId, mutatedDataArray, body, authData);     

       

      return Response.json({
        status: 'success',
        message: result.message,
        transactions_dataNode: result.record_id
      });
      
    
 
  } catch (err) {
    console.error(`Request failed:`, err);
    return Response.json(
      { status: 'error', 
      message: `Data Post error ${err.message}` },
      { status: 500 }
    );
  }
}

export async function PUT(TransactionsRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = TransactionsRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await TransactionsRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await TransactionsRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(TransactionsRequest);
     
    if (!isTokenValid) {
      return Response.json(
        { status: 'unauthorized', message: tokenError },
        { status: 403 }
      );
    }
    
    // -----------------------------
    // SIMPLE ROLE VALIDATION
    // -----------------------------
    const canUpdate = validateRoleAccess({
      table: 'transactions',
      source: 'Transactions',
      action : 'update',
      role: 'manage_transactions',
      authData
    });

    if (!canUpdate.valid) {
      return Response.json({
        status: 'error',
        message: canUpdate.message,
        data: []
      });
    }
    
    const TransactionsFormAction = body.transactions_mosy_action;
    const transactions_dataNode_value = base64Decode(body.transactions_dataNode);
    
    const newId = magicRandomStr(7);

		
  
  //--- Begin  transactions inputs array ---// 
  const TransactionsInputsArr = {

    "transaction_number" : "?", 
    "user_id" : "?", 
    "transaction_type" : "?", 
    "source_wallet_id" : "?", 
    "destination_wallet_id" : "?", 
    "source_currency" : "?", 
    "destination_currency" : "?", 
    "amount" : "?", 
    "exchange_rate" : "?", 
    "converted_amount" : "?", 
    "transaction_fee" : "?", 
    "reference_number" : "?", 
    "transaction_notes" : "?", 
    "transaction_status" : "?", 
    "completed_on" : "?", 
    "created_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End transactions inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('transactions',TransactionsInputsArr, TransactionsRequest, newId, authData)
       
      // update table Transactions
      const result = await UpdateTransactions(newId, mutatedDataArray, body, authData, `primkey='${transactions_dataNode_value}'`)

      

      return Response.json({
        status: 'success',
        message: result.message,
        transactions_dataNode: transactions_dataNode_value
      });
 

  } catch (err) {
    console.error(`Request failed:`, err);
    return Response.json(
      { status: 'error', 
      message: `Data Post error ${err.message}` },
      { status: 500 }
    );
  }
}


