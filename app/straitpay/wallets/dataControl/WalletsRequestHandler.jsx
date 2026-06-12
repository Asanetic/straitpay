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
export async function insertWallets() {
 //console.log(`Form wallets insert sent `)

  return await mosyPostFormData({
    formId: 'wallets_profile_form',
    url: apiRoutes.wallets.base,
    method: 'POST',
    isMultipart: true,
  });
}

//update record 
export async function updateWallets() {

  //console.log(`Form wallets update sent `)

  return await mosyPostFormData({
    formId: 'wallets_profile_form',
    url: apiRoutes.wallets.base,
    method: 'PUT',
    isMultipart: true,
  });
}


///receive form actions from profile page  
export async function inteprateWalletsFormAction(e, setters) {
  e.preventDefault();

  const form = e.target;
  const formDataObj = new FormData(form);
  const actionType = formDataObj.get('wallets_mosy_action');
 
 //console.log(`Form wallets submission received action : ${actionType}`)

  try {
    let result = null;
    let actionMessage ='Record added succesfully!';

    if (actionType === 'add_wallets') {

      actionMessage ='Record added succesfully!';

      result = await insertWallets();
    }

    if (actionType === 'update_wallets') {

      actionMessage ='Record updated succesfully!';

      result = await updateWallets();
    }

    if (result?.status === 'success') {
      
      const walletsUptoken = btoa(result.wallets_dataNode || '');

      //set id key
      setters.setWalletsUptoken(walletsUptoken);
      
      //update url with new walletsUptoken
      mosyUpdateUrlParam('wallets_dataNode', walletsUptoken)

      setters.setWalletsActionStatus('update_wallets')
    
      setters.setSnackMessage(actionMessage);

      return {
        status: 'success',
        message: actionMessage,
        newToken: walletsUptoken,
        actionName : actionType,
        actionType : 'wallets_form_submission'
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


export async function initWalletsProfileData(rawQstr) { 

  MosyNotify({message : 'Refreshing Wallets' , icon:'refresh', addTimer:false})

  try {
    // Fetch the  data with the given key
    const response = await mosyGetData({
      endpoint: apiRoutes.wallets.base,
      params: { 
      ...rawQstr,
      src : btoa(`initWalletsProfileData`)
      },
    });

    // Handle the successful response
    if (response.status === 'success') {
      //console.log('wallets Data:', response.data);  // Process the data

       closeMosyModal()

      return response.data?.[0] || {};  // Return the actual record

    } else {
          
      console.log('Error fetching wallets data:', response.message);  // Handle error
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


export async function DeleteWallets(token = '') {

    try {
      MosyNotify({message:"Sending delete request",icon:"send", addTimer : false})
    
      const response = await mosyGetData({
        endpoint: apiRoutes.wallets.delete,
        params: { 
          _wallets_delete_record: (token), 
          },
      });

      console.log('Token DeleteWallets '+token)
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


export async function getWalletsListData(qstr = {}) {

  //manage pagination 
  const pageNo = mosyUrlParam('qwallets_page','0')
  const recordsPerPage = mosyGetLSData('systemDataLimit', '11')

  try {
    const response = await mosyGetData({
      endpoint: apiRoutes.wallets.base,
      params: { 
        ... qstr, 
        pageNo : pageNo,
        pageSize : recordsPerPage,
        orderType : 'desc', 
        src : btoa(`getWalletsListData`)
        },
    });

    if (response.status === 'success') {
      //console.log('wallets Data:', response.data);
      return response; //Return the data
    } else {
      console.log('Error fetching wallets data:', response);
      MosyNotify({message:response.message, icon:'times-circle', iconColor :'text-danger'})
      
      return []; // Safe fallback
    }
  } catch (err) {

   MosyNotify({message:err, icon:'times-circle', iconColor :'text-danger'})

    console.log('Error:', err);
    return []; //  Even safer fallback
  }
}


export async function loadWalletsListData(customQueryStr, setters) {

    const gftWallets = MosySecureFilterEngine('wallets');
    let finalFilterStr = (gftWallets);    

    if(customQueryStr!='')
    {
      finalFilterStr = customQueryStr;
    }

    setters.setWalletsLoading(true);
    
    const walletsListData = await getWalletsListData(finalFilterStr);
    
    setters.setWalletsLoading(false)
    setters.setWalletsListData(walletsListData?.data)

    setters.setWalletsListPageCount(walletsListData?.pagination?.page_count)


    return walletsListData

}
  
  
export async function walletsProfileData(customQueryStr, setters, router, customProfileData={}) {

    const walletsTokenId = mosyUrlParam('wallets_dataNode');
    
    const deleteParam = mosyUrlParam('wallets_delete');

    //manage  the staff_uptoken value  basically detect primkey
    let decodedWalletsToken = '0';
    if (walletsTokenId) {
      
      decodedWalletsToken = atob(walletsTokenId); // Decode the record_id
      setters.setWalletsUptoken(walletsTokenId);
      setters.setWalletsActionStatus('update_wallets');
      
    }
    
    //override customQueryStr if there is an active staff_uptoken else use customQueryStr if any
    let rawWalletsQueryStr ={Node:btoa(decodedWalletsToken)}
    if(customQueryStr!='')
    {
      // if no wallets_dataNode set , use customQueryStr
      if (!walletsTokenId) {
       rawWalletsQueryStr = customQueryStr
      }
    }

    const profileDataRecord = await initWalletsProfileData(rawWalletsQueryStr)

    if(deleteParam){
      popDeleteDialog(walletsTokenId, setters, router)
    }
    
    // Merge with custom injected values (custom wins)
    const finalProfileData = {
      ...profileDataRecord,
      ...customProfileData,    
    };
      

    setters.setWalletsNode(finalProfileData)
    
    
}
  
  

export function InteprateWalletsEvent(data) {
     
  //console.log(' Wallets Child gave us:', data);

  const actionName = data?.actionName

  const childActionName = { [actionName]: true };

  if(childActionName.select_wallets){

    if(data?.profile)
    {
    
    //const childStateSetters = data?.setters.childSetters

    const parentSetter = data?.setters.parentStateSetters 

    parentSetter?.setLocalEventSignature(magicRandomStr())
    parentSetter?.setParentUseEffectKey(magicRandomStr())
    parentSetter?.setActiveScrollId('WalletsProfileTray')

    
    mosyUpdateUrlParam('wallets_dataNode', btoa(data?.token))
    
    const router = data?.router
      
    const url = data?.url

    router.push(url, { scroll: false });

    }else{

    //const childStateSetters = data?.setters.childSetters

    const parentSetter = data?.setters.parentStateSetters 

    parentSetter?.setWalletsCustomProfileQuery(data?.qstr)

    parentSetter?.setLocalEventSignature(magicRandomStr())
    parentSetter?.setParentUseEffectKey(magicRandomStr())
    parentSetter?.setActiveScrollId('WalletsProfileTray')

    
    mosyUpdateUrlParam('wallets_dataNode', btoa(data?.token))
    
    }
  }

  if(childActionName.add_wallets){

    const stateSetter =data?.setters.childStateSetters
    const parentStateSetter =data?.setters.parentStateSetters

    //console.log(`add wallets `, data?.setters)

    if(stateSetter.setLocalEventSignature){
     stateSetter?.setLocalEventSignature(magicRandomStr())
    }

    if(parentStateSetter){
      if(parentStateSetter.setLocalEventSignature){
        parentStateSetter?.setLocalEventSignature(magicRandomStr())
        parentStateSetter?.setActiveScrollId('WalletsProfileTray')
      }
    }
     
  }

  if(childActionName.update_wallets){
    const stateSetter =data?.setters.childStateSetters
    const parentStateSetter =data?.setters.parentStateSetters

    //console.log(`update wallets `, data?.setters)

    if(stateSetter.setLocalEventSignature){
     stateSetter?.setLocalEventSignature(magicRandomStr())
    }

    if(parentStateSetter){
      if(parentStateSetter.setLocalEventSignature){
        parentStateSetter?.setLocalEventSignature(magicRandomStr())
        parentStateSetter?.setActiveScrollId('WalletsProfileTray')
        
      }
    }
  }

  if(childActionName.delete_wallets){

    popDeleteDialog(btoa(data?.token), data?.setters)

 }

  
}


export function popDeleteDialog(deleteToken, setters, router, afterDeleteUrl='../wallets/list')
{     

  //console.log(`popDeleteDialog`, setters)
  const childSetters = setters?.childStateSetters
  
  MosyAlertCard({
  
    icon : "trash",
  
    message: "Are you sure you want to delete this record?",

    autoDismissOnClick : false,
  
    onYes: () => {
  
      DeleteWallets(deleteToken).then(response=>{
  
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
       deleteUrlParam('wallets_delete');
        
    }
  
  });

}