
//utils 
import {base64Decode, mosyUploadFile, mosyDeleteFile, magicRandomStr , mosySecureSelect} from '../../../apiUtils/dataControl/dataUtils';

import { AppUsersBatchMutations } from './AppUsersBatchMutations';

//be gate keeper and auth 
import { mosyMutateQuery, mutateInputArray } from '../../beMonitor';

//role access control 
import { validateRoleAccess } from '../../validateRoleAccess';

import { processAuthToken } from '../../../auth/authManager';

import { AddAppUsers, UpdateAppUsers } from './AppUsersDbGateway';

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
      table: 'app_users',
      source: 'AppUsers',
      action : 'select',
      role: 'view_app_users',
      authData
    });

    if (!canSelect.valid) {
      return Response.json({
        status: 'error',
        message: canSelect.message,
        data: []
      });
    }

    
    // app_users column DictionaryMap
  const AppUsersColumnDictionary={

    Node : "primkey", 
    NodeId : "record_id", 
    recordId : "record_id", 
    accountType : "account_type", 
    businessName : "business_name", 
    fullName : "full_name", 
    phoneNumber : "phone_number", 
    alternativePhoneNumber : "alternative_phone_number", 
    emailAddress : "email_address", 
    password : "password", 
    country : "country", 
    city : "city", 
    physicalAddress : "physical_address", 
    postalAddress : "postal_address", 
    nationalIdNumber : "national_id_number", 
    passportNumber : "passport_number", 
    kraPin : "kra_pin", 
    companyRegistrationNumber : "company_registration_number", 
    profilePhoto : "profile_photo", 
    preferredCurrency : "preferred_currency", 
    accountStatus : "account_status", 
    emailVerified : "email_verified", 
    phoneVerified : "phone_verified", 
    lastLoginOn : "last_login_on", 
    createdOn : "created_on", 
    updatedOn : "updated_on", 
    createdAt : "created_at", 
    updatedAt : "updated_at", 

  }


    
    
    
    
   const result = await mosySecureSelect({
      table: `app_users`,
      recordIdColumn: `record_id`,
      dictionary: AppUsersColumnDictionary,
      searchParams,
      authData,
      batchMutations: AppUsersBatchMutations,
      defaultOrderColumn : `primkey`
    });

    return Response.json({
      status: 'success',
      message: 'AppUsers data retrieved',
      ...result
    });
      
   
  } catch (err) {
    console.error('GET AppUsers failed:', err);
    return Response.json(
      { status: 'error', message: err.message },
      { status: 500 }
    );
  }
}



export async function POST(AppUsersRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = AppUsersRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await AppUsersRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await AppUsersRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(AppUsersRequest);
     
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
      table: 'app_users',
      source: 'AppUsers',
      action : 'create',
      role: 'manage_app_users',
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

		
  
  //--- Begin  app_users inputs array ---// 
  const AppUsersInputsArr = {

    "account_type" : "?", 
    "business_name" : "?", 
    "full_name" : "?", 
    "phone_number" : "?", 
    "alternative_phone_number" : "?", 
    "email_address" : "?", 
    "password" : "?", 
    "country" : "?", 
    "city" : "?", 
    "physical_address" : "?", 
    "postal_address" : "?", 
    "national_id_number" : "?", 
    "passport_number" : "?", 
    "kra_pin" : "?", 
    "company_registration_number" : "?", 
    "profile_photo" : "?", 
    "preferred_currency" : "?", 
    "account_status" : "?", 
    "email_verified" : "?", 
    "phone_verified" : "?", 
    "last_login_on" : "?", 
    "created_on" : "?", 
    "updated_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End app_users inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('app_users',AppUsersInputsArr, AppUsersRequest, newId, authData)

      
      mutatedDataArray.record_id = newId;
      
      // Insert into table AppUsers
      const result = await AddAppUsers(newId, mutatedDataArray, body, authData);     

       
                // Now handle the file upload for profile_photo, if any
                if (body.fileapp_users_profile_photo) {
                  if(body["fileapp_users_profile_photo"].size>0){
                  try {
                    
                    const filePath = await mosyUploadFile(body[ "fileapp_users_profile_photo"], "media/app_users");
                    
                    AppUsersInputsArr.profile_photo = filePath; // Update file path in the database

                    // After file upload, update the database with the file path
                    await UpdateAppUsers(newId, { profile_photo: filePath }, body, authData,  `primkey='${result.record_id}'`)
                    
                    let fileToDelete = body.media_app_users_profile_photo;
                      
                    //Delete file if need be

                  } catch (fileErr) {
                    console.error("File upload failed:", fileErr);
                    // You can either handle this error or return a partial success message
                  }
                }
               }

      return Response.json({
        status: 'success',
        message: result.message,
        app_users_dataNode: result.record_id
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

export async function PUT(AppUsersRequest) {
  try {
    let body;
    let isMultipart = false;

    const contentType = AppUsersRequest.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      isMultipart = true;
      const formData = await AppUsersRequest.formData();

      // Convert FormData to plain object
      body = {};
      for (let [key, value] of formData.entries()) {
        body[key] = value;
      }

    } else {
      body = await AppUsersRequest.json();
    }
    
    
    const { valid: isTokenValid, reason: tokenError, data: authData } = processAuthToken(AppUsersRequest);
     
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
      table: 'app_users',
      source: 'AppUsers',
      action : 'update',
      role: 'manage_app_users',
      authData
    });

    if (!canUpdate.valid) {
      return Response.json({
        status: 'error',
        message: canUpdate.message,
        data: []
      });
    }
    
    const AppUsersFormAction = body.app_users_mosy_action;
    const app_users_dataNode_value = base64Decode(body.app_users_dataNode);
    
    const newId = magicRandomStr(7);

		
  
  //--- Begin  app_users inputs array ---// 
  const AppUsersInputsArr = {

    "account_type" : "?", 
    "business_name" : "?", 
    "full_name" : "?", 
    "phone_number" : "?", 
    "alternative_phone_number" : "?", 
    "email_address" : "?", 
    "password" : "?", 
    "country" : "?", 
    "city" : "?", 
    "physical_address" : "?", 
    "postal_address" : "?", 
    "national_id_number" : "?", 
    "passport_number" : "?", 
    "kra_pin" : "?", 
    "company_registration_number" : "?", 
    "profile_photo" : "?", 
    "preferred_currency" : "?", 
    "account_status" : "?", 
    "email_verified" : "?", 
    "phone_verified" : "?", 
    "last_login_on" : "?", 
    "created_on" : "?", 
    "updated_on" : "?", 
    "created_at" : "?", 
    "updated_at" : "?", 

  };

  //--- End app_users inputs array --//

    //mutate requested values eg add authData.hive_site_id or add more values that only the back end control etc 
    const mutatedDataArray =mutateInputArray('app_users',AppUsersInputsArr, AppUsersRequest, newId, authData)
       
      // update table AppUsers
      const result = await UpdateAppUsers(newId, mutatedDataArray, body, authData, `primkey='${app_users_dataNode_value}'`)

      
                // Now handle the file upload for profile_photo, if any
                if (body.fileapp_users_profile_photo) {
                  if(body["fileapp_users_profile_photo"].size>0){
                  try {
                    
                    const filePath = await mosyUploadFile(body[ "fileapp_users_profile_photo"], "media/app_users");
                    
                    AppUsersInputsArr.profile_photo = filePath; // Update file path in the database

                    // After file upload, update the database with the file path
                    await UpdateAppUsers(newId, { profile_photo: filePath }, body, authData,  `primkey='${app_users_dataNode_value}'`)
                    
                    let fileToDelete = body.media_app_users_profile_photo;
                      
                    //Delete old file
mosyDeleteFile(fileToDelete);
// Log or store deleted file: fileToDelete

                  } catch (fileErr) {
                    console.error("File upload failed:", fileErr);
                    // You can either handle this error or return a partial success message
                  }
                }
               }

      return Response.json({
        status: 'success',
        message: result.message,
        app_users_dataNode: app_users_dataNode_value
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


