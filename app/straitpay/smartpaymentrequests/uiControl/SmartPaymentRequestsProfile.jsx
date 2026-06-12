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
import { inteprateSmartPaymentRequestsFormAction, smartPaymentRequestsProfileData , popDeleteDialog, InteprateSmartPaymentRequestsEvent } from '../dataControl/SmartPaymentRequestsRequestHandler';

//state management
import { useSmartPaymentRequestsState } from '../dataControl/SmartPaymentRequestsStateManager';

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

import {InteprateAppUsersEvent} from '../../appusers/dataControl/AppUsersRequestHandler';
import AppUsersList from '../../appusers/uiControl/AppUsersList';
import {InteprateSmartPaymentsEvent} from '../../smartpayments/dataControl/SmartPaymentsRequestHandler';
import SmartPaymentsList from '../../smartpayments/uiControl/SmartPaymentsList';
import {InteprateSmartMessagesEvent} from '../../smartmessages/dataControl/SmartMessagesRequestHandler';
import SmartMessagesList from '../../smartmessages/uiControl/SmartMessagesList';
import AppUsersProfile from '../../appusers/uiControl/AppUsersProfile';
import SmartPaymentsProfile from '../../smartpayments/uiControl/SmartPaymentsProfile';
import SmartMessagesProfile from '../../smartmessages/uiControl/SmartMessagesProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from send-request.jsx
import {
  sendPaymentRequest
} from '../logicControl/send-request';

// Imports from mark-paid.jsx
import {
  markRequestPaid
} from '../logicControl/mark-paid';

// Imports from mark-expired.jsx
import {
  markRequestExpired
} from '../logicControl/mark-expired';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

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
export const MOSY_ACCESS_KEY = "MANAGE_SMART_PAYMENT_REQUESTS";

//live data detial / profile component

export default function SmartPaymentRequestsProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="SmartPaymentRequestsMainProfilePage",
    parentProfileItemId = "SmartPaymentRequestsProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage SmartPaymentRequests states
  const [stateItem, stateItemSetters] = useSmartPaymentRequestsState(settersOverrides);
  const smart_payment_requestsNode = stateItem.smartPaymentRequestsNode
  
  // -- basic states --//
  const paramSmartPaymentRequestsUptoken  = stateItem.smartPaymentRequestsUptoken
  const smartPaymentRequestsActionStatus = stateItem.smartPaymentRequestsActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setSmartPaymentRequestsNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postSmartPaymentRequestsFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateSmartPaymentRequestsFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postSmartPaymentRequestsFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("SmartPaymentRequestsProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    smartPaymentRequestsProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setAppUsersCustomProfileQuery Script
  const setAppUsersCustomProfileQuery = stateItemSetters.setAppUsersCustomProfileQuery;
  const appUsersCustomProfileQuery =  stateItem.appUsersCustomProfileQuery;
  
  useEffect(() => {
    if (smart_payment_requestsNode?.primkey && setAppUsersCustomProfileQuery) {
      
      const query = {recordId:btoa(smart_payment_requestsNode?.related_record_id)    };
      
      const tokenUrl = mosyUrlParam("app_users_dataNode")
      
      if(!tokenUrl)
      {
        setAppUsersCustomProfileQuery(query);
      }
      
    }
  }, [smart_payment_requestsNode, setAppUsersCustomProfileQuery]);
  
  //setSmartPaymentsCustomProfileQuery Script
  const setSmartPaymentsCustomProfileQuery = stateItemSetters.setSmartPaymentsCustomProfileQuery;
  const smartPaymentsCustomProfileQuery =  stateItem.smartPaymentsCustomProfileQuery;
  
  useEffect(() => {
    if (smart_payment_requestsNode?.primkey && setSmartPaymentsCustomProfileQuery) {
      
      const query = {requestReference:btoa(smart_payment_requestsNode?.request_reference)        };
      
      const tokenUrl = mosyUrlParam("smart_payments_dataNode")
      
      if(!tokenUrl)
      {
        setSmartPaymentsCustomProfileQuery(query);
      }
      
    }
  }, [smart_payment_requestsNode, setSmartPaymentsCustomProfileQuery]);
  
  //setSmartMessagesCustomProfileQuery Script
  const setSmartMessagesCustomProfileQuery = stateItemSetters.setSmartMessagesCustomProfileQuery;
  const smartMessagesCustomProfileQuery =  stateItem.smartMessagesCustomProfileQuery;
  
  useEffect(() => {
    if (smart_payment_requestsNode?.primkey && setSmartMessagesCustomProfileQuery) {
      
      const query = {relatedRecordId:btoa(smart_payment_requestsNode?.related_record_id)            };
      
      const tokenUrl = mosyUrlParam("smart_messages_dataNode")
      
      if(!tokenUrl)
      {
        setSmartMessagesCustomProfileQuery(query);
      }
      
    }
  }, [smart_payment_requestsNode, setSmartMessagesCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="SmartPaymentRequestsProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postSmartPaymentRequestsFormData} encType="multipart/form-data" id="smart_payment_requests_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  smart_payment_requestsNode?.primkey ? (
                    
                    <span>{`Smart Payment Requests / ${smart_payment_requestsNode?.request_title}`}</span>
                    
                  ) : customProfileData?.SmartPaymentRequestsTitle ? (
                    
                    <span>{customProfileData.SmartPaymentRequestsTitle}</span>
                    
                  ) : (
                    
                    <span>New Smart Payment Requests</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramSmartPaymentRequestsUptoken && (
                    <DeleteButton
                    src="SmartPaymentRequestsMainProfilePage"
                    tableName="smart_payment_requests"
                    uptoken={paramSmartPaymentRequestsUptoken}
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
                
                
                
                {paramSmartPaymentRequestsUptoken && (
                  <>
                  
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
                  <MosyActionButton
                  source="SmartPaymentRequestsProfile"
                  action="view_user_profile_profile_action_btn"
                  label="View User Profile"
                  icon="list"
                  
                  onClick={()=>{
                    
                    viewAppUsers({childCol:`recordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})
                    
                  }}
                  />
                  
                  <div className="position-relative d-inline-block mr-2">
                    
                    <MosyActionButton
                    source="SmartPaymentRequestsProfile"
                    action="more_profile_action_btn"
                    label="More..."
                    icon="ellipsis-v"
                    
                    onClick={(e)=>{
                      
                      const node = document.getElementById("SmartPaymentRequests_more_profile_actions");
                      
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
                    id="SmartPaymentRequests_more_profile_actions"
                    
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
                        smart_payment_requestsNode?.primkey ? (
                          
                          <span>{`Smart Payment Requests / ${smart_payment_requestsNode?.request_title}`}</span>
                          
                        ) : customProfileData?.SmartPaymentRequestsTitle ? (
                          
                          <span>{customProfileData.SmartPaymentRequestsTitle}</span>
                          
                        ) : (
                          
                          <span>New Smart Payment Requests</span>
                          
                        )}
                        - advanced options
                        
                      </h6>
                      
                      <button
                      type="button"
                      aria-label="Close"
                      
                      onClick={()=>{
                        document.getElementById("SmartPaymentRequests_more_profile_actions").style.display = "none";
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
                    document.getElementById("SmartPaymentRequests_more_profile_actions").style.display = "none";
                  }}
                  >
                  
                  <div className="row m-0 align-items-center">
                    
                    
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="SmartPaymentRequestsProfile"
                      action="view_payments_profile_action_btn"
                      label="View Payments"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartPayments({childCol:`requestReference`,parentColVal:smart_payment_requestsNode.request_reference,parentName:smart_payment_requestsNode.request_title})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="SmartPaymentRequestsProfile"
                      action="view_messages_profile_action_btn"
                      label="View Messages"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartMessages({childCol:`relatedRecordId`,parentColVal:smart_payment_requestsNode.related_record_id,parentName:smart_payment_requestsNode.request_title})
                        
                      }}
                      />
                    </div>
                    
                  </div>
                  
                </div>
                
              </div>
              
            </div>
          </>
        )}
        
        {paramSmartPaymentRequestsUptoken && showNavigationIsle && (
          <>
          
          <DeleteButton
          src="SmartPaymentRequestsMainProfilePage"
          tableName="smart_payment_requests"
          uptoken={paramSmartPaymentRequestsUptoken}
          stateItemSetters={stateItemSetters}
          parentStateSetters={parentStateSetters}
          router={router}
          onDelete={popDeleteDialog}
          />
          
          
          <AddNewButton
          src="SmartPaymentRequestsMainProfilePage"
          tableName="smart_payment_requests"
          link="./profile"
          label="New Smart Payment Requests"
          icon="plus-circle" />
        </>
      )}
      
    </div>
  </div></>
  <div className="col-md-12 pt-4 p-0 hive_profile_navigation_divider d-lg-none" id=""></div>
  {/*    Navigation isle      */}
  <div className="row justify-content-center m-0 p-0 col-md-12" id="">
    {/*    Image section isle      */}
    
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
            <LiveSearchDropdown
            apiEndpoint={apiRoutes.smartpayments.base}
            tblName="smart_payments"
            parentTable="smart_payment_requests"
            inputName="_smart_payments_payment_reference_request_reference"
            hiddenInputName="request_reference"
            valueField="request_reference"
            displayField="payment_reference"
            label="Payment Reference"
            defaultValue={{ request_reference: smart_payment_requestsNode?.request_reference || "", payment_reference: smart_payment_requestsNode?._smart_payments_payment_reference_request_reference || "" }}
            onSelect={(id) => console.log("Just the ID:", id)}
            onSelectFull={(dataRes) =>  console.log("Data seleted")}
            onInputChange={handleInputChange}
            defaultColSize={`col-md-4 hive_data_cell  hive_data_cell ${
              customProfileData?.request_reference
              ? 'd-none'
              : ''
            }`}
            context={{hostParent : hostParent}}
            />
            
            <MosySmartField
            module="smart_payment_requests"
            field="request_title"
            label="Request Title"
            value={smart_payment_requestsNode?.request_title || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="title"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="related_module"
            label="Related Module"
            value={smart_payment_requestsNode?.related_module || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            <LiveSearchDropdown
            apiEndpoint={apiRoutes.smartmessages.base}
            tblName="smart_messages"
            parentTable="smart_payment_requests"
            inputName="_smart_messages_recipient_name_related_record_id"
            hiddenInputName="related_record_id"
            valueField="related_record_id"
            displayField="recipient_name"
            label="Recipient Name"
            defaultValue={{ related_record_id: smart_payment_requestsNode?.related_record_id || "", recipient_name: smart_payment_requestsNode?._smart_messages_recipient_name_related_record_id || "" }}
            onSelect={(id) => console.log("Just the ID:", id)}
            onSelectFull={(dataRes) =>  console.log("Data seleted")}
            onInputChange={handleInputChange}
            defaultColSize={`col-md-4 hive_data_cell  hive_data_cell ${
              customProfileData?.related_record_id
              ? 'd-none'
              : ''
            }`}
            context={{hostParent : hostParent}}
            />
            
            <MosySmartField
            module="smart_payment_requests"
            field="payer_name"
            label="Payer Name"
            value={smart_payment_requestsNode?.payer_name || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="payer_phone"
            label="Payer Phone"
            value={smart_payment_requestsNode?.payer_phone || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="payer_email"
            label="Payer Email"
            value={smart_payment_requestsNode?.payer_email || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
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
            
            <MosySmartField
            module="smart_payment_requests"
            field="amount_requested"
            label="Amount Requested"
            value={smart_payment_requestsNode?.amount_requested || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="amount_paid"
            label="Amount Paid"
            value={smart_payment_requestsNode?.amount_paid || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="balance_amount"
            label="Balance Amount"
            value={smart_payment_requestsNode?.balance_amount || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="payment_shortcode"
            label="Payment Shortcode"
            value={smart_payment_requestsNode?.payment_shortcode || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="payment_link"
            label="Payment Link"
            value={smart_payment_requestsNode?.payment_link || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="request_notes"
            label="Request Notes"
            value={smart_payment_requestsNode?.request_notes || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="expiry_date"
            label="Expiry Date"
            value={smart_payment_requestsNode?.expiry_date || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="request_status"
            label="Request Status"
            value={smart_payment_requestsNode?.request_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="created_by"
            label="Created By"
            value={smart_payment_requestsNode?.created_by || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="created_on"
            label="Created On"
            value={smart_payment_requestsNode?.created_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="updated_on"
            label="Updated On"
            value={smart_payment_requestsNode?.updated_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="created_at"
            label="Created At"
            value={smart_payment_requestsNode?.created_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_payment_requests"
            field="updated_at"
            label="Updated At"
            value={smart_payment_requestsNode?.updated_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
            />
            
          </div>
          
          <div className="col-md-12 text-center">
            <SubmitButtons
            src="SmartPaymentRequestsMainProfilePage"
            tblName="smart_payment_requests"
            extraClass="optional-custom-class"
            
            />
          </div>
        </div></div>
        {/*    Input cells section isle      */}
      </div>
      
      <section className="hive_control">
        <input type="hidden" id="smart_payment_requests_dataNode" name="smart_payment_requests_dataNode" value={paramSmartPaymentRequestsUptoken}/>
        <input type="hidden" id="smart_payment_requests_mosy_action" name="smart_payment_requests_mosy_action" value={smartPaymentRequestsActionStatus}/>
      </section>
      
      
    </div>
    
  </form>
  
  
  <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
    {/*<hive_mini_list/>*/}
    
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      title={`User Profile`}
      source="smart_payment_requests_AppUsersProfile"
      component={AppUsersProfile}
      table="smart_payment_requests"
      key={`AppUsersProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : appUsersCustomProfileQuery,
        hostParent : "SmartPaymentRequestsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_payment_requests_request_title_record_id:smart_payment_requestsNode?.request_title,
          record_id:smart_payment_requestsNode?.related_record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      title={`Payments`}
      source="smart_payment_requests_SmartPaymentsProfile"
      component={SmartPaymentsProfile}
      table="smart_payment_requests"
      key={`SmartPaymentsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartPaymentsCustomProfileQuery,
        hostParent : "SmartPaymentRequestsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_payment_requests_request_title_request_reference:smart_payment_requestsNode?.request_title,
          request_reference:smart_payment_requestsNode?.request_reference
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartPaymentsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      title={`Messages`}
      source="smart_payment_requests_SmartMessagesProfile"
      component={SmartMessagesProfile}
      table="smart_payment_requests"
      key={`SmartMessagesProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartMessagesCustomProfileQuery,
        hostParent : "SmartPaymentRequestsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_payment_requests_request_title_related_record_id:smart_payment_requestsNode?.request_title,
          related_record_id:smart_payment_requestsNode?.related_record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartMessagesEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    
    
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../appusers/list?smart_payment_requests_mosyfilter=${btoa(`{recordId:btoa(smart_payment_requestsNode?.related_record_id)    }`)}`}
      title={`User Profile`}
      source="smart_payment_requests_AppUsersList"
      component={AppUsersList}
      table="smart_payment_requests"
      key={`AppUsersList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(smart_payment_requestsNode?.related_record_id)    },
        customProfilePath:"../appusers/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartpayments/list?smart_payment_requests_mosyfilter=${btoa(`{requestReference:btoa(smart_payment_requestsNode?.request_reference)        }`)}`}
      title={`Payments`}
      source="smart_payment_requests_SmartPaymentsList"
      component={SmartPaymentsList}
      table="smart_payment_requests"
      key={`SmartPaymentsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {requestReference:btoa(smart_payment_requestsNode?.request_reference)        },
        customProfilePath:"../smartpayments/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateSmartPaymentsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {smart_payment_requestsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartmessages/list?smart_payment_requests_mosyfilter=${btoa(`{relatedRecordId:btoa(smart_payment_requestsNode?.related_record_id)            }`)}`}
      title={`Messages`}
      source="smart_payment_requests_SmartMessagesList"
      component={SmartMessagesList}
      table="smart_payment_requests"
      key={`SmartMessagesList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {relatedRecordId:btoa(smart_payment_requestsNode?.related_record_id)            },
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

