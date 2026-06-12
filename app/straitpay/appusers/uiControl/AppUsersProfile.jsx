'use client';

//React
import { useEffect, useState } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';
//access control
import {MosyAccessControl} from "../../UiControl/MosyAccessControl"
import {MosyUIGuard } from "../../UiControl/MosyUiGuard"


//components
import { MosyAlertCard, MosyNotify ,closeMosyModal } from  '../../../MosyUtils/ActionModals';
import MosySnackWidget from '../../../MosyUtils/MosySnackWidget';

//basic utils
import { mosyScrollTo , deleteUrlParam, mosyFormInputHandler,mosyUrlParam ,mosyTonum  } from '../../../MosyUtils/hiveUtils';

//data control and processors
import { inteprateAppUsersFormAction, appUsersProfileData , popDeleteDialog, InteprateAppUsersEvent } from '../dataControl/AppUsersRequestHandler';

//state management
import { useAppUsersState } from '../dataControl/AppUsersStateManager';

//profile components
import {
  SubmitButtons,
  AddNewButton,
  LiveSearchDropdown,
  MosySmartField,
  MosyActionButton,
  SmartDropdown,
  DeleteButton ,
  MosyImageViewer,
  MosyFileUploadButton
} from '../../UiControl/componentControl';

//def logo
import logo from '../../../img/logo/logo.png'; // outside public!

import MosyHtmlEditor from '../../../MosyUtils/htmlEditor'

//routes manager
///handle routes
import { getApiRoutes } from '../../AppRoutes/apiRoutesHandler';

// Use default base root (/)
const apiRoutes = getApiRoutes();

import {InteprateWalletsEvent} from '../../wallets/dataControl/WalletsRequestHandler';
import WalletsList from '../../wallets/uiControl/WalletsList';
import {InteprateTransactionsEvent} from '../../transactions/dataControl/TransactionsRequestHandler';
import TransactionsList from '../../transactions/uiControl/TransactionsList';
import {InteprateSmartPaymentRequestsEvent} from '../../smartpaymentrequests/dataControl/SmartPaymentRequestsRequestHandler';
import SmartPaymentRequestsList from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsList';
import {InteprateSmartPaymentsEvent} from '../../smartpayments/dataControl/SmartPaymentsRequestHandler';
import SmartPaymentsList from '../../smartpayments/uiControl/SmartPaymentsList';
import {InteprateSmartMessagesEvent} from '../../smartmessages/dataControl/SmartMessagesRequestHandler';
import SmartMessagesList from '../../smartmessages/uiControl/SmartMessagesList';
import WalletsProfile from '../../wallets/uiControl/WalletsProfile';
import TransactionsProfile from '../../transactions/uiControl/TransactionsProfile';
import SmartPaymentRequestsProfile from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsProfile';
import SmartPaymentsProfile from '../../smartpayments/uiControl/SmartPaymentsProfile';
import SmartMessagesProfile from '../../smartmessages/uiControl/SmartMessagesProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from send-message.jsx
import {
  sendUserMessage
} from '../logicControl/send-message';

// Imports from create-payment-request.jsx
import {
  requestUserPayment
} from '../logicControl/create-payment-request';

// Imports from activate-account.jsx
import {
  activateAccount
} from '../logicControl/activate-account';

// Imports from suspend-account.jsx
import {
  suspendAccount
} from '../logicControl/suspend-account';

// Imports from verify-email.jsx
import {
  verifyEmail
} from '../logicControl/verify-email';

// Imports from verify-phone.jsx
import {
  verifyPhone
} from '../logicControl/verify-phone';

// Imports from create-wallet.jsx
import {
  createWallet
} from '../logicControl/create-wallet';

// Imports from wallets-automapper.jsx
import {
  viewWallets
} from '../../wallets/logicControl/wallets-automapper';

// Imports from transactions-automapper.jsx
import {
  viewTransactions
} from '../../transactions/logicControl/transactions-automapper';

// Imports from smart_payment_requests-automapper.jsx
import {
  viewSmartPaymentRequests
} from '../../smartpaymentrequests/logicControl/smart_payment_requests-automapper';

// Imports from smart_payments-automapper.jsx
import {
  viewSmartPayments
} from '../../smartpayments/logicControl/smart_payments-automapper';

// Imports from smart_messages-automapper.jsx
import {
  viewSmartMessages
} from '../../smartmessages/logicControl/smart_messages-automapper';



// export profile

//import minilist component manager
import { MosyProfileSection} from '../../UiControl/dataMapUiControl';


///component access control key
export const MOSY_ACCESS_KEY = "MANAGE_APP_USERS";

//live data detial / profile component

export default function AppUsersProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="AppUsersMainProfilePage",
    parentProfileItemId = "AppUsersProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage AppUsers states
  const [stateItem, stateItemSetters] = useAppUsersState(settersOverrides);
  const app_usersNode = stateItem.appUsersNode
  
  // -- basic states --//
  const paramAppUsersUptoken  = stateItem.appUsersUptoken
  const appUsersActionStatus = stateItem.appUsersActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setAppUsersNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postAppUsersFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateAppUsersFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postAppUsersFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("AppUsersProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    appUsersProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setWalletsCustomProfileQuery Script
  const setWalletsCustomProfileQuery = stateItemSetters.setWalletsCustomProfileQuery;
  const walletsCustomProfileQuery =  stateItem.walletsCustomProfileQuery;
  
  useEffect(() => {
    if (app_usersNode?.primkey && setWalletsCustomProfileQuery) {
      
      const query = {userId:btoa(app_usersNode?.record_id)    };
      
      const tokenUrl = mosyUrlParam("wallets_dataNode")
      
      if(!tokenUrl)
      {
        setWalletsCustomProfileQuery(query);
      }
      
    }
  }, [app_usersNode, setWalletsCustomProfileQuery]);
  
  //setTransactionsCustomProfileQuery Script
  const setTransactionsCustomProfileQuery = stateItemSetters.setTransactionsCustomProfileQuery;
  const transactionsCustomProfileQuery =  stateItem.transactionsCustomProfileQuery;
  
  useEffect(() => {
    if (app_usersNode?.primkey && setTransactionsCustomProfileQuery) {
      
      const query = {userId:btoa(app_usersNode?.record_id)        };
      
      const tokenUrl = mosyUrlParam("transactions_dataNode")
      
      if(!tokenUrl)
      {
        setTransactionsCustomProfileQuery(query);
      }
      
    }
  }, [app_usersNode, setTransactionsCustomProfileQuery]);
  
  //setSmartPaymentRequestsCustomProfileQuery Script
  const setSmartPaymentRequestsCustomProfileQuery = stateItemSetters.setSmartPaymentRequestsCustomProfileQuery;
  const smartPaymentRequestsCustomProfileQuery =  stateItem.smartPaymentRequestsCustomProfileQuery;
  
  useEffect(() => {
    if (app_usersNode?.primkey && setSmartPaymentRequestsCustomProfileQuery) {
      
      const query = {relatedRecordId:btoa(app_usersNode?.record_id)            };
      
      const tokenUrl = mosyUrlParam("smart_payment_requests_dataNode")
      
      if(!tokenUrl)
      {
        setSmartPaymentRequestsCustomProfileQuery(query);
      }
      
    }
  }, [app_usersNode, setSmartPaymentRequestsCustomProfileQuery]);
  
  //setSmartPaymentsCustomProfileQuery Script
  const setSmartPaymentsCustomProfileQuery = stateItemSetters.setSmartPaymentsCustomProfileQuery;
  const smartPaymentsCustomProfileQuery =  stateItem.smartPaymentsCustomProfileQuery;
  
  useEffect(() => {
    if (app_usersNode?.primkey && setSmartPaymentsCustomProfileQuery) {
      
      const query = {relatedRecordId:btoa(app_usersNode?.record_id)                };
      
      const tokenUrl = mosyUrlParam("smart_payments_dataNode")
      
      if(!tokenUrl)
      {
        setSmartPaymentsCustomProfileQuery(query);
      }
      
    }
  }, [app_usersNode, setSmartPaymentsCustomProfileQuery]);
  
  //setSmartMessagesCustomProfileQuery Script
  const setSmartMessagesCustomProfileQuery = stateItemSetters.setSmartMessagesCustomProfileQuery;
  const smartMessagesCustomProfileQuery =  stateItem.smartMessagesCustomProfileQuery;
  
  useEffect(() => {
    if (app_usersNode?.primkey && setSmartMessagesCustomProfileQuery) {
      
      const query = {relatedRecordId:btoa(app_usersNode?.record_id)                    };
      
      const tokenUrl = mosyUrlParam("smart_messages_dataNode")
      
      if(!tokenUrl)
      {
        setSmartMessagesCustomProfileQuery(query);
      }
      
    }
  }, [app_usersNode, setSmartMessagesCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="AppUsersProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postAppUsersFormData} encType="multipart/form-data" id="app_users_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  app_usersNode?.primkey ? (
                    
                    <span>{`App Users / ${app_usersNode?.business_name}`}</span>
                    
                  ) : customProfileData?.AppUsersTitle ? (
                    
                    <span>{customProfileData.AppUsersTitle}</span>
                    
                  ) : (
                    
                    <span>New App Users</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramAppUsersUptoken && (
                    <DeleteButton
                    src="AppUsersMainProfilePage"
                    tableName="app_users"
                    uptoken={paramAppUsersUptoken}
                    stateItemSetters={stateItemSetters}
                    parentStateSetters={parentStateSetters}
                    
                    onDelete={popDeleteDialog}
                    />
                  )}
                </div>)}</>
              </h3>
              {/*    Title isle      */}
              
              
              
              {/*    Navigation isle      */}
              <><div className="row justify-content-end m-0 p-0 col-md-12  p-3  hive_profile_navigation " id="">
                <div className="col-md-4 text-left p-0 hive_profile_nav_back_to_list_tray" id="">
                  
                  {showNavigationIsle && (
                    <>
                    <Link href={backToList} className="text-info hive_profile_nav_back_to_list "><i className="fa fa-arrow-left"></i> Back to list</Link>
                  </>
                )}
                
              </div>
              <div className="col-md-8 p-0 text-right hive_profile_nav_add_new_tray" id="">
                
                
                
                {paramAppUsersUptoken && (
                  <>
                  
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
                  
                  <div className="position-relative d-inline-block mr-2">
                    
                    <MosyActionButton
                    source="AppUsersProfile"
                    action="more_profile_action_btn"
                    label="More..."
                    icon="ellipsis-v"
                    
                    onClick={(e)=>{
                      
                      const node = document.getElementById("AppUsers_more_profile_actions");
                      
                      if(node.style.display === "block")
                      {
                        node.style.display = "none";
                      }
                      else
                      {
                        const rect = e.currentTarget.getBoundingClientRect();
                        
                        node.style.top = (rect.bottom + 8) + "px";
                        
                        node.style.display = "block";
                      }
                      
                    }}
                    />
                    
                    <div
                    id="AppUsers_more_profile_actions"
                    
                    style={{
                    }}
                    
                    className="bg-white border p-0 _more_button_tray_actions"
                    >
                    
                    <div
                    className="d-flex align-items-center justify-content-between px-3 py-2 btn-primary"
                    style={{ borderBottom:"1px solid #e5e7eb" }}
                    >
                    
                    <h6 className="m-0 fw-bold" style={{ fontSize:"0.95rem" }}>
                      
                      <i
                      className="fa fa-grid mr-2"
                      style={{ color:"#6c757d" }}
                      ></i>
                      
                      
                      {
                        app_usersNode?.primkey ? (
                          
                          <span>{`App Users / ${app_usersNode?.business_name}`}</span>
                          
                        ) : customProfileData?.AppUsersTitle ? (
                          
                          <span>{customProfileData.AppUsersTitle}</span>
                          
                        ) : (
                          
                          <span>New App Users</span>
                          
                        )}
                        - advanced options
                        
                      </h6>
                      
                      <button
                      type="button"
                      aria-label="Close"
                      
                      onClick={()=>{
                        document.getElementById("AppUsers_more_profile_actions").style.display = "none";
                      }}
                      
                      style={{
                        background:"none",
                        border:"none",
                        cursor:"pointer",
                        padding:"4px 8px",
                        borderRadius:"8px",
                        fontSize:"1.1rem",
                        color:"#6c757d"
                      }}
                      >
                      
                      <i className="fa fa-times text-light"></i>
                      
                    </button>
                    
                  </div>
                  
                  <div
                  className="p-3"
                  
                  onClick={()=>{
                    document.getElementById("AppUsers_more_profile_actions").style.display = "none";
                  }}
                  >
                  
                  <div className="row m-0 align-items-center">
                    
                    
                    <div className="col-auto p-1">
                      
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
                    </div>
                    <div className="col-auto p-1">
                      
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
                    </div>
                    <div className="col-auto p-1">
                      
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
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="AppUsersProfile"
                      action="view_user_wallets_profile_action_btn"
                      label="View User Wallets"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewWallets({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="AppUsersProfile"
                      action="view_transaction_history_profile_action_btn"
                      label="View Transaction History"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewTransactions({childCol:`userId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="AppUsersProfile"
                      action="view_payment_requests_profile_action_btn"
                      label="View Payment Requests"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="AppUsersProfile"
                      action="view_payments_profile_action_btn"
                      label="View Payments"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartPayments({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="AppUsersProfile"
                      action="view_message_history_profile_action_btn"
                      label="View Message History"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:app_usersNode.record_id,parentName:app_usersNode.full_name})
                        
                      }}
                      />
                    </div>
                    
                  </div>
                  
                </div>
                
              </div>
              
            </div>
          </>
        )}
        
        {paramAppUsersUptoken && showNavigationIsle && (
          <>
          
          <DeleteButton
          src="AppUsersMainProfilePage"
          tableName="app_users"
          uptoken={paramAppUsersUptoken}
          stateItemSetters={stateItemSetters}
          parentStateSetters={parentStateSetters}
          router={router}
          onDelete={popDeleteDialog}
          />
          
          
          <AddNewButton
          src="AppUsersMainProfilePage"
          tableName="app_users"
          link="./profile"
          label="New App Users"
          icon="plus-circle" />
        </>
      )}
      
    </div>
  </div></>
  <div className="col-md-12 pt-4 p-0 hive_profile_navigation_divider d-lg-none" id=""></div>
  {/*    Navigation isle      */}
  <div className="row justify-content-center m-0 p-0 col-md-12" id="">
    {/*    Image section isle      */}
    
    <div className="col-md-6 mr-lg-5">
      
      <div className="col-md-12 p-0 text-center mb-3">
        <div className="col-md-12 m-2"><b>Profile Photo</b></div>
        <MosyImageViewer
        media={`/api/mediaroom?media=${btoa((app_usersNode?.profile_photo || ""))}`}
        mediaRoot={""}
        defaultLogo={logo.src}
        imageClass="product_image"
        />
        
        <div className="">
          <MosyFileUploadButton
          tblName="app_users"
          attribute="profile_photo"
          />
        </div>
        <input type="hidden" name="media_app_users_profile_photo" value={app_usersNode?.profile_photo || ""}/>
      </div>
      
      
    </div>
    {/*    Image section isle      */}
    
    {/*  //-------------    main content starts here  ------------------------------ */}
    
    
    
    <div className="col-md-12 row justify-content-center m-0  p-0">
      {/*    Input cells section isle      */}
      <div className="col-md-12 row p-0 justify-content-center p-0 m-0">
        <div className="col-md-12 bg-white border border_set shadow-md p-4 mb-4 hive_form_section  ">
          <h5 className="col-md-12 row p-2 justify-content-center p-0 m-0">
            <div className="col-md-3 bg-dark mb-3 mb-lg-0 mt-lg-3" style={{height: "1px"}}></div>
            <div className="col-md-5 text-center">Basic Information</div>
            <div className="col-md-4 bg-dark mt-3" style={{height: "1px"}}></div>
          </h5>
          
          <div className="col-md-12 pt-3 p-0" id=""></div>
          
          <div className="row justify-content-start col-md-12 p-0 m-0 ">
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Account Type</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.appusers.base}
              idField="primkey"
              labelField="account_type"
              inputName="account_type"
              label="Account Type"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={app_usersNode?.account_type || ""}
              />
            </div>
            
            
            <MosySmartField
            module="app_users"
            field="business_name"
            label="Business Name"
            value={app_usersNode?.business_name || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="full_name"
            label="Full Name"
            value={app_usersNode?.full_name || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="phone_number"
            label="Phone Number"
            value={app_usersNode?.phone_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="alternative_phone_number"
            label="Alternative Phone Number"
            value={app_usersNode?.alternative_phone_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="email_address"
            label="Email Address"
            value={app_usersNode?.email_address || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="password"
            label="Password"
            value={app_usersNode?.password || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="password"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
          </div>
          
        </div>
        
        <div className="col-md-12 bg-white border border_set shadow-md p-4 mb-4 hive_form_section  ">
          <h5 className="col-md-12 row p-2 justify-content-center p-0 m-0">
            <div className="col-md-3 bg-dark mb-3 mb-lg-0 mt-lg-3" style={{height: "1px"}}></div>
            <div className="col-md-5 text-center"></div>
            <div className="col-md-4 bg-dark mt-3" style={{height: "1px"}}></div>
          </h5>
          
          <div className="col-md-12 pt-3 p-0" id=""></div>
          
          <div className="row justify-content-start col-md-12 p-0 m-0 ">
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Country</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.appusers.base}
              idField="primkey"
              labelField="country"
              inputName="country"
              label="Country"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={app_usersNode?.country || ""}
              />
            </div>
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">City</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.appusers.base}
              idField="primkey"
              labelField="city"
              inputName="city"
              label="City"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={app_usersNode?.city || ""}
              />
            </div>
            
            
            <MosySmartField
            module="app_users"
            field="physical_address"
            label="Physical Address"
            value={app_usersNode?.physical_address || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="postal_address"
            label="Postal Address"
            value={app_usersNode?.postal_address || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="national_id_number"
            label="National Id Number"
            value={app_usersNode?.national_id_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="passport_number"
            label="Passport Number"
            value={app_usersNode?.passport_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="password"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="kra_pin"
            label="Kra Pin"
            value={app_usersNode?.kra_pin || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="company_registration_number"
            label="Company Registration Number"
            value={app_usersNode?.company_registration_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Preferred Currency</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.appusers.base}
              idField="primkey"
              labelField="preferred_currency"
              inputName="preferred_currency"
              label="Preferred Currency"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={app_usersNode?.preferred_currency || ""}
              />
            </div>
            
            
            <MosySmartField
            module="app_users"
            field="account_status"
            label="Account Status"
            value={app_usersNode?.account_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="email_verified"
            label="Email Verified"
            value={app_usersNode?.email_verified || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="phone_verified"
            label="Phone Verified"
            value={app_usersNode?.phone_verified || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="last_login_on"
            label="Last Login On"
            value={app_usersNode?.last_login_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="created_on"
            label="Created On"
            value={app_usersNode?.created_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="updated_on"
            label="Updated On"
            value={app_usersNode?.updated_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="created_at"
            label="Created At"
            value={app_usersNode?.created_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="app_users"
            field="updated_at"
            label="Updated At"
            value={app_usersNode?.updated_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
            />
            
          </div>
          
          <div className="col-md-12 text-center">
            <SubmitButtons
            src="AppUsersMainProfilePage"
            tblName="app_users"
            extraClass="optional-custom-class"
            
            />
          </div>
        </div></div>
        {/*    Input cells section isle      */}
      </div>
      
      <section className="hive_control">
        <input type="hidden" id="app_users_dataNode" name="app_users_dataNode" value={paramAppUsersUptoken}/>
        <input type="hidden" id="app_users_mosy_action" name="app_users_mosy_action" value={appUsersActionStatus}/>
      </section>
      
      
    </div>
    
  </form>
  
  
  <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
    {/*<hive_mini_list/>*/}
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      title={`User Wallets`}
      source="app_users_WalletsProfile"
      component={WalletsProfile}
      table="app_users"
      key={`WalletsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : walletsCustomProfileQuery,
        hostParent : "AppUsersProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _app_users_full_name_user_id:app_usersNode?.full_name,
          user_id:app_usersNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateWalletsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {app_usersNode?.primkey && (
      <MosyProfileSection
      title={`Transaction History`}
      source="app_users_TransactionsProfile"
      component={TransactionsProfile}
      table="app_users"
      key={`TransactionsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : transactionsCustomProfileQuery,
        hostParent : "AppUsersProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _app_users_full_name_user_id:app_usersNode?.full_name,
          user_id:app_usersNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateTransactionsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {app_usersNode?.primkey && (
      <MosyProfileSection
      title={`Payment Requests`}
      source="app_users_SmartPaymentRequestsProfile"
      component={SmartPaymentRequestsProfile}
      table="app_users"
      key={`SmartPaymentRequestsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartPaymentRequestsCustomProfileQuery,
        hostParent : "AppUsersProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _app_users_full_name_related_record_id:app_usersNode?.full_name,
          related_record_id:app_usersNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartPaymentRequestsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {app_usersNode?.primkey && (
      <MosyProfileSection
      title={`Payments`}
      source="app_users_SmartPaymentsProfile"
      component={SmartPaymentsProfile}
      table="app_users"
      key={`SmartPaymentsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartPaymentsCustomProfileQuery,
        hostParent : "AppUsersProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _app_users_full_name_related_record_id:app_usersNode?.full_name,
          related_record_id:app_usersNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartPaymentsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {app_usersNode?.primkey && (
      <MosyProfileSection
      title={`Message History`}
      source="app_users_SmartMessagesProfile"
      component={SmartMessagesProfile}
      table="app_users"
      key={`SmartMessagesProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartMessagesCustomProfileQuery,
        hostParent : "AppUsersProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _app_users_full_name_related_record_id:app_usersNode?.full_name,
          related_record_id:app_usersNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartMessagesEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../wallets/list?app_users_mosyfilter=${btoa(`{userId:btoa(app_usersNode?.record_id)    }`)}`}
      title={`User Wallets`}
      source="app_users_WalletsList"
      component={WalletsList}
      table="app_users"
      key={`WalletsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {userId:btoa(app_usersNode?.record_id)    },
        customProfilePath:"../wallets/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateWalletsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../transactions/list?app_users_mosyfilter=${btoa(`{userId:btoa(app_usersNode?.record_id)        }`)}`}
      title={`Transaction History`}
      source="app_users_TransactionsList"
      component={TransactionsList}
      table="app_users"
      key={`TransactionsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {userId:btoa(app_usersNode?.record_id)        },
        customProfilePath:"../transactions/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateTransactionsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartpaymentrequests/list?app_users_mosyfilter=${btoa(`{relatedRecordId:btoa(app_usersNode?.record_id)            }`)}`}
      title={`Payment Requests`}
      source="app_users_SmartPaymentRequestsList"
      component={SmartPaymentRequestsList}
      table="app_users"
      key={`SmartPaymentRequestsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {relatedRecordId:btoa(app_usersNode?.record_id)            },
        customProfilePath:"../smartpaymentrequests/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateSmartPaymentRequestsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartpayments/list?app_users_mosyfilter=${btoa(`{relatedRecordId:btoa(app_usersNode?.record_id)                }`)}`}
      title={`Payments`}
      source="app_users_SmartPaymentsList"
      component={SmartPaymentsList}
      table="app_users"
      key={`SmartPaymentsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {relatedRecordId:btoa(app_usersNode?.record_id)                },
        customProfilePath:"../smartpayments/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateSmartPaymentsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {app_usersNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartmessages/list?app_users_mosyfilter=${btoa(`{relatedRecordId:btoa(app_usersNode?.record_id)                    }`)}`}
      title={`Message History`}
      source="app_users_SmartMessagesList"
      component={SmartMessagesList}
      table="app_users"
      key={`SmartMessagesList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {relatedRecordId:btoa(app_usersNode?.record_id)                    },
        customProfilePath:"../smartmessages/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateSmartMessagesEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
  </div>
</div>
</div>


{/* snack notifications -- */}
{snackMessage &&(
  <MosySnackWidget
  content={snackMessage}
  duration={5000}
  type="custom"
  onDone={() => {
    stateItemSetters.setSnackMessage("");
    stateItem.snackOnDone(); // Run whats inside onDone
    deleteUrlParam("snack_alert")
  }}
  
  />)}
  {/* snack notifications -- */}
  
  
  {/* ================== End Feature Section========================== ------*/}
</div>

);

}

