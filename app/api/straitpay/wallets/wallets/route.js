
//utils 
import {base64Decode, mosyUploadFile, mosyDeleteFile, magicRandomStr , mosySecureSelect} from '../../../apiUtils/dataControl/dataUtils';

import { WalletsBatchMutations } from './WalletsBatchMutations';

//be gate keeper and auth 
import { mosyMutateQuery, mutateInputArray } from '../../beMonitor';

//role access control 
import { validateRoleAccess } from '../../validateRoleAccess';

import { processAuthToken } from '../../../auth/authManager';

import { AddWallets, UpdateWallets } from './WalletsDbGateway';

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
      table: 'wallets',
      source: 'Wallets',
      action : 'select',
      role: 'view_wallets',
      authData
    });

    if (!canSelect.valid) {
      return Response.json({
        status: 'error',
        message: canSelect.message,
        data: []
      });
    }

    
    // wallets column DictionaryMap
  const WalletsColumnDictionary={

    Node : "primkey", 
    NodeId : "record_id", 
    recordId : "record_id", 
    userId : "user_id", 
    walletNumber : "wallet_number", 
    currencyCode : "currency_code", 
    walletBalance : "wallet_balance", 
    walletStatus : "wallet_status", 
    createdOn : "created_on", 
    updatedOn : "updated_on", 
    createdAt : "created_at", 
    updatedAt : "updated_at", 

  }


    
    
    
    
   const result = await mosySecureSelect({
      table: `wallets`,
      recordIdColumn: `record_id`,
      dictionary: WalletsColumnDictionary,
      searchParams,
      authData,
      batchMutations: WalletsBatchMutations,
      defaultOrderColumn : `primkey`
    });

    return Response.json({
      status: 'success',
      message: 'Wallets data retrieved',
      ...result
    });
      
   
  } catch (err) {
    console.error('GET Wallets failed:', err);
    return Response.json(
      { status: 'error', message: err.message },
      { status: 500 }
    );
  }
}



export async function POST(WalletsRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = WalletsRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await WalletsRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await WalletsRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(WalletsRequest);
     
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
      table: 'wallets',
      source: 'Wallets',
      action : 'create',
      role: 'manage_wallets',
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

		
  
  //--- Begin  wallets inputs array ---// 
  const WalletsInputsArr = {

    "user_id" : "?", 
    "wallet_number" : "?", 
    "currency_code" : "?", 
    "wallet_balance" : "?", 
    "wallet_status" : "?", 
    "created_on" : "?", 
    "updated_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End wallets inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('wallets',WalletsInputsArr, WalletsRequest, newId, authData)

      
      mutatedDataArray.record_id = newId;
      
      // Insert into table Wallets
      const result = await AddWallets(newId, mutatedDataArray, body, authData);     

       

      return Response.json({
        status: 'success',
        message: result.message,
        wallets_dataNode: result.record_id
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

export async function PUT(WalletsRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = WalletsRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await WalletsRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await WalletsRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(WalletsRequest);
     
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
      table: 'wallets',
      source: 'Wallets',
      action : 'update',
      role: 'manage_wallets',
      authData
    });

    if (!canUpdate.valid) {
      return Response.json({
        status: 'error',
        message: canUpdate.message,
        data: []
      });
    }
    
    const WalletsFormAction = body.wallets_mosy_action;
    const wallets_dataNode_value = base64Decode(body.wallets_dataNode);
    
    const newId = magicRandomStr(7);

		
  
  //--- Begin  wallets inputs array ---// 
  const WalletsInputsArr = {

    "user_id" : "?", 
    "wallet_number" : "?", 
    "currency_code" : "?", 
    "wallet_balance" : "?", 
    "wallet_status" : "?", 
    "created_on" : "?", 
    "updated_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End wallets inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('wallets',WalletsInputsArr, WalletsRequest, newId, authData)
       
      // update table Wallets
      const result = await UpdateWallets(newId, mutatedDataArray, body, authData, `primkey='${wallets_dataNode_value}'`)

      

      return Response.json({
        status: 'success',
        message: result.message,
        wallets_dataNode: wallets_dataNode_value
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


