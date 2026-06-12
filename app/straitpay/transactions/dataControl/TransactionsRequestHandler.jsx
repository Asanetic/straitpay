'use client';
//hive / data utils
import { mosyPostFormData, mosyGetData, mosyUrlParam, mosyUpdateUrlParam , deleteUrlParam, magicRandomStr, mosyGetLSData  } from '../../../MosyUtils/hiveUtils';

//action modals 
import { MosyNotify , closeMosyModal, MosyAlertCard } from '../../../MosyUtils/ActionModals';

//filter util
import { MosySecureFilterEngine } from '../../DataControl/MosyFilterEngine';

//custom event manager 
import { customEventHandler } from '../../DataControl/customDataFunction';

//routes manager
///handle routes 
import { getApiRoutes } from '../../AppRoutes/apiRoutesHandler';

// Use default base root (/)
const apiRoutes = getApiRoutes();

//insert data
export async function insertTransactions() {
 //console.log(`Form transactions insert sent `)

  return await mosyPostFormData({
    formId: 'transactions_profile_form',
    url: apiRoutes.transactions.base,
    method: 'POST',
    isMultipart: true,
  });
}

//update record 
export async function updateTransactions() {

  //console.log(`Form transactions update sent `)

  return await mosyPostFormData({
    formId: 'transactions_profile_form',
    url: apiRoutes.transactions.base,
    method: 'PUT',
    isMultipart: true,
  });
}


///receive form actions from profile page  
export async function inteprateTransactionsFormAction(e, setters) {
  e.preventDefault();

  const form = e.target;
  const formDataObj = new FormData(form);
  const actionType = formDataObj.get('transactions_mosy_action');
 
 //console.log(`Form transactions submission received action : ${actionType}`)

  try {
    let result = null;
    let actionMessage ='Record added succesfully!';

    if (actionType === 'add_transactions') {

      actionMessage ='Record added succesfully!';

      result = await insertTransactions();
    }

    if (actionType === 'update_transactions') {

      actionMessage ='Record updated succesfully!';

      result = await updateTransactions();
    }

    if (result?.status === 'success') {
      
      const transactionsUptoken = btoa(result.transactions_dataNode || '');

      //set id key
      setters.setTransactionsUptoken(transactionsUptoken);
      
      //update url with new transactionsUptoken
      mosyUpdateUrlParam('transactions_dataNode', transactionsUptoken)

      setters.setTransactionsActionStatus('update_transactions')
    
      setters.setSnackMessage(actionMessage);

      return {
        status: 'success',
        message: actionMessage,
        newToken: transactionsUptoken,
        actionName : actionType,
        actionType : 'transactions_form_submission'
      };
            
      
    } else {
      MosyNotify({message:result.message, icon:'times-circle', iconColor :'text-danger'})
      
      return {
        status: 'error',
        message: result,
        actionName: actionType,
        newToken: null
      };
      
    }

  } catch (error) {
    console.error('Form error:', error);
    
      MosyNotify({message:result.message, icon:'times-circle', iconColor :'text-danger'})
    
      return {
        status: 'error',
        message: result,
        actionName: actionType,
        newToken: null
      };
      
  } 
}


export async function initTransactionsProfileData(rawQstr) { 

  MosyNotify({message : 'Refreshing Transactions' , icon:'refresh', addTimer:false})

  try {
    // Fetch the  data with the given key
    const response = await mosyGetData({
      endpoint: apiRoutes.transactions.base,
      params: { 
      ...rawQstr,
      src : btoa(`initTransactionsProfileData`)
      },
    });

    // Handle the successful response
    if (response.status === 'success') {
      //console.log('transactions Data:', response.data);  // Process the data

       closeMosyModal()

      return response.data?.[0] || {};  // Return the actual record

    } else {
          
      console.log('Error fetching transactions data:', response.message);  // Handle error
      MosyNotify({message:response.message, icon:'times-circle', iconColor :'text-danger'})

      closeMosyModal()

      return {}
    }
  } catch (err) {

    closeMosyModal()

    console.log('Error:', err);
    return {}
  }
}


export async function DeleteTransactions(token = '') {

    try {
      MosyNotify({message:"Sending delete request",icon:"send", addTimer : false})
    
      const response = await mosyGetData({
        endpoint: apiRoutes.transactions.delete,
        params: { 
          _transactions_delete_record: (token), 
          },
      });

      console.log('Token DeleteTransactions '+token)
      if (response.status === 'success') {

        closeMosyModal();

        return response; // Return the data
      } else {
        console.error('Error deleting systemusers data:', response.message);
        
        closeMosyModal();

        MosyNotify({message:response.message, icon:'times-circle', iconColor :'text-danger'})

        return response; // Safe fallback
      }
    } catch (err) {
      console.error('Error:', err);
      closeMosyModal();
      
      return []; //  Even safer fallback
    }

}


export async function getTransactionsListData(qstr = {}) {

  //manage pagination 
  const pageNo = mosyUrlParam('qtransactions_page','0')
  const recordsPerPage = mosyGetLSData('systemDataLimit', '11')

  try {
    const response = await mosyGetData({
      endpoint: apiRoutes.transactions.base,
      params: { 
        ... qstr, 
        pageNo : pageNo,
        pageSize : recordsPerPage,
        orderType : 'desc', 
        src : btoa(`getTransactionsListData`)
        },
    });

    if (response.status === 'success') {
      //console.log('transactions Data:', response.data);
      return response; //Return the data
    } else {
      console.log('Error fetching transactions data:', response);
      MosyNotify({message:response.message, icon:'times-circle', iconColor :'text-danger'})
      
      return []; // Safe fallback
    }
  } catch (err) {

   MosyNotify({message:err, icon:'times-circle', iconColor :'text-danger'})

    console.log('Error:', err);
    return []; //  Even safer fallback
  }
}


export async function loadTransactionsListData(customQueryStr, setters) {

    const gftTransactions = MosySecureFilterEngine('transactions');
    let finalFilterStr = (gftTransactions);    

    if(customQueryStr!='')
    {
      finalFilterStr = customQueryStr;
    }

    setters.setTransactionsLoading(true);
    
    const transactionsListData = await getTransactionsListData(finalFilterStr);
    
    setters.setTransactionsLoading(false)
    setters.setTransactionsListData(transactionsListData?.data)

    setters.setTransactionsListPageCount(transactionsListData?.pagination?.page_count)


    return transactionsListData

}
  
  
export async function transactionsProfileData(customQueryStr, setters, router, customProfileData={}) {

    const transactionsTokenId = mosyUrlParam('transactions_dataNode');
    
    const deleteParam = mosyUrlParam('transactions_delete');

    //manage  the staff_uptoken value  basically detect primkey
    let decodedTransactionsToken = '0';
    if (transactionsTokenId) {
      
      decodedTransactionsToken = atob(transactionsTokenId); // Decode the record_id
      setters.setTransactionsUptoken(transactionsTokenId);
      setters.setTransactionsActionStatus('update_transactions');
      
    }
    
    //override customQueryStr if there is an active staff_uptoken else use customQueryStr if any
    let rawTransactionsQueryStr ={Node:btoa(decodedTransactionsToken)}
    if(customQueryStr!='')
    {
      // if no transactions_dataNode set , use customQueryStr
      if (!transactionsTokenId) {
       rawTransactionsQueryStr = customQueryStr
      }
    }

    const profileDataRecord = await initTransactionsProfileData(rawTransactionsQueryStr)

    if(deleteParam){
      popDeleteDialog(transactionsTokenId, setters, router)
    }
    
    // Merge with custom injected values (custom wins)
    const finalProfileData = {
      ...profileDataRecord,
      ...customProfileData,    
    };
      

    setters.setTransactionsNode(finalProfileData)
    
    
}
  
  

export function InteprateTransactionsEvent(data) {
     
  //console.log(' Transactions Child gave us:', data);

  const actionName = data?.actionName

  const childActionName = { [actionName]: true };

  if(childActionName.select_transactions){

    if(data?.profile)
    {
    
    //const childStateSetters = data?.setters.childSetters

    const parentSetter = data?.setters.parentStateSetters 

    parentSetter?.setLocalEventSignature(magicRandomStr())
    parentSetter?.setParentUseEffectKey(magicRandomStr())
    parentSetter?.setActiveScrollId('TransactionsProfileTray')

    
    mosyUpdateUrlParam('transactions_dataNode', btoa(data?.token))
    
    const router = data?.router
      
    const url = data?.url

    router.push(url, { scroll: false });

    }else{

    //const childStateSetters = data?.setters.childSetters

    const parentSetter = data?.setters.parentStateSetters 

    parentSetter?.setTransactionsCustomProfileQuery(data?.qstr)

    parentSetter?.setLocalEventSignature(magicRandomStr())
    parentSetter?.setParentUseEffectKey(magicRandomStr())
    parentSetter?.setActiveScrollId('TransactionsProfileTray')

    
    mosyUpdateUrlParam('transactions_dataNode', btoa(data?.token))
    
    }
  }

  if(childActionName.add_transactions){

    const stateSetter =data?.setters.childStateSetters
    const parentStateSetter =data?.setters.parentStateSetters

    //console.log(`add transactions `, data?.setters)

    if(stateSetter.setLocalEventSignature){
     stateSetter?.setLocalEventSignature(magicRandomStr())
    }

    if(parentStateSetter){
      if(parentStateSetter.setLocalEventSignature){
        parentStateSetter?.setLocalEventSignature(magicRandomStr())
        parentStateSetter?.setActiveScrollId('TransactionsProfileTray')
      }
    }
     
  }

  if(childActionName.update_transactions){
    const stateSetter =data?.setters.childStateSetters
    const parentStateSetter =data?.setters.parentStateSetters

    //console.log(`update transactions `, data?.setters)

    if(stateSetter.setLocalEventSignature){
     stateSetter?.setLocalEventSignature(magicRandomStr())
    }

    if(parentStateSetter){
      if(parentStateSetter.setLocalEventSignature){
        parentStateSetter?.setLocalEventSignature(magicRandomStr())
        parentStateSetter?.setActiveScrollId('TransactionsProfileTray')
        
      }
    }
  }

  if(childActionName.delete_transactions){

    popDeleteDialog(btoa(data?.token), data?.setters)

 }

  
}


export function popDeleteDialog(deleteToken, setters, router, afterDeleteUrl='../transactions/list')
{     

  //console.log(`popDeleteDialog`, setters)
  const childSetters = setters?.childStateSetters
  
  MosyAlertCard({
  
    icon : "trash",
  
    message: "Are you sure you want to delete this record?",

    autoDismissOnClick : false,
  
    onYes: () => {
  
      DeleteTransactions(deleteToken).then(response=>{
  
        if(response.status!='error')
        {
          childSetters?.setSnackMessage("Record deleted succesfully!")
          childSetters?.setParentUseEffectKey(magicRandomStr());
          childSetters?.setLocalEventSignature(magicRandomStr());

          if(router){
            router.push(`${afterDeleteUrl}?snack_alert=Record Deleted successfully!`)
          }
       }
      })
  
    },
  
    onNo: () => {
  
      // Remove the param from the URL
       closeMosyModal()
       deleteUrlParam('transactions_delete');
        
    }
  
  });

}