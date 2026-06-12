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
import { inteprateSmartMessagesFormAction, smartMessagesProfileData , popDeleteDialog, InteprateSmartMessagesEvent } from '../dataControl/SmartMessagesRequestHandler';

//state management
import { useSmartMessagesState } from '../dataControl/SmartMessagesStateManager';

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
import {InteprateTransactionsEvent} from '../../transactions/dataControl/TransactionsRequestHandler';
import TransactionsList from '../../transactions/uiControl/TransactionsList';
import {InteprateSmartPaymentRequestsEvent} from '../../smartpaymentrequests/dataControl/SmartPaymentRequestsRequestHandler';
import SmartPaymentRequestsList from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsList';
import AppUsersProfile from '../../appusers/uiControl/AppUsersProfile';
import TransactionsProfile from '../../transactions/uiControl/TransactionsProfile';
import SmartPaymentRequestsProfile from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from resend-message.jsx
import {
  resendMessage
} from '../logicControl/resend-message';

// Imports from mark-read.jsx
import {
  markMessageRead
} from '../logicControl/mark-read';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

// Imports from transactions-automapper.jsx
import {
  viewTransactions
} from '../../transactions/logicControl/transactions-automapper';

// Imports from smart_payment_requests-automapper.jsx
import {
  viewSmartPaymentRequests
} from '../../smartpaymentrequests/logicControl/smart_payment_requests-automapper';



// export profile

//import minilist component manager
import { MosyProfileSection} from '../../UiControl/dataMapUiControl';


///component access control key
export const MOSY_ACCESS_KEY = "MANAGE_SMART_MESSAGES";

//live data detial / profile component

export default function SmartMessagesProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="SmartMessagesMainProfilePage",
    parentProfileItemId = "SmartMessagesProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage SmartMessages states
  const [stateItem, stateItemSetters] = useSmartMessagesState(settersOverrides);
  const smart_messagesNode = stateItem.smartMessagesNode
  
  // -- basic states --//
  const paramSmartMessagesUptoken  = stateItem.smartMessagesUptoken
  const smartMessagesActionStatus = stateItem.smartMessagesActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setSmartMessagesNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postSmartMessagesFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateSmartMessagesFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postSmartMessagesFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("SmartMessagesProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    smartMessagesProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setAppUsersCustomProfileQuery Script
  const setAppUsersCustomProfileQuery = stateItemSetters.setAppUsersCustomProfileQuery;
  const appUsersCustomProfileQuery =  stateItem.appUsersCustomProfileQuery;
  
  useEffect(() => {
    if (smart_messagesNode?.primkey && setAppUsersCustomProfileQuery) {
      
      const query = {recordId:btoa(smart_messagesNode?.related_record_id)    };
      
      const tokenUrl = mosyUrlParam("app_users_dataNode")
      
      if(!tokenUrl)
      {
        setAppUsersCustomProfileQuery(query);
      }
      
    }
  }, [smart_messagesNode, setAppUsersCustomProfileQuery]);
  
  //setTransactionsCustomProfileQuery Script
  const setTransactionsCustomProfileQuery = stateItemSetters.setTransactionsCustomProfileQuery;
  const transactionsCustomProfileQuery =  stateItem.transactionsCustomProfileQuery;
  
  useEffect(() => {
    if (smart_messagesNode?.primkey && setTransactionsCustomProfileQuery) {
      
      const query = {recordId:btoa(smart_messagesNode?.related_record_id)        };
      
      const tokenUrl = mosyUrlParam("transactions_dataNode")
      
      if(!tokenUrl)
      {
        setTransactionsCustomProfileQuery(query);
      }
      
    }
  }, [smart_messagesNode, setTransactionsCustomProfileQuery]);
  
  //setSmartPaymentRequestsCustomProfileQuery Script
  const setSmartPaymentRequestsCustomProfileQuery = stateItemSetters.setSmartPaymentRequestsCustomProfileQuery;
  const smartPaymentRequestsCustomProfileQuery =  stateItem.smartPaymentRequestsCustomProfileQuery;
  
  useEffect(() => {
    if (smart_messagesNode?.primkey && setSmartPaymentRequestsCustomProfileQuery) {
      
      const query = {recordId:btoa(smart_messagesNode?.related_record_id)            };
      
      const tokenUrl = mosyUrlParam("smart_payment_requests_dataNode")
      
      if(!tokenUrl)
      {
        setSmartPaymentRequestsCustomProfileQuery(query);
      }
      
    }
  }, [smart_messagesNode, setSmartPaymentRequestsCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="SmartMessagesProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postSmartMessagesFormData} encType="multipart/form-data" id="smart_messages_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  smart_messagesNode?.primkey ? (
                    
                    <span>{`Smart Messages / ${smart_messagesNode?.related_record_id}`}</span>
                    
                  ) : customProfileData?.SmartMessagesTitle ? (
                    
                    <span>{customProfileData.SmartMessagesTitle}</span>
                    
                  ) : (
                    
                    <span>New Smart Messages</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramSmartMessagesUptoken && (
                    <DeleteButton
                    src="SmartMessagesMainProfilePage"
                    tableName="smart_messages"
                    uptoken={paramSmartMessagesUptoken}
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
                
                
                
                {paramSmartMessagesUptoken && (
                  <>
                  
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
                  <MosyActionButton
                  source="SmartMessagesProfile"
                  action="view_user_profile_profile_action_btn"
                  label="View User Profile"
                  icon="list"
                  
                  onClick={()=>{
                    
                    viewAppUsers({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})
                    
                  }}
                  />
                  <MosyActionButton
                  source="SmartMessagesProfile"
                  action="view_transaction_profile_action_btn"
                  label="View Transaction"
                  icon="list"
                  
                  onClick={()=>{
                    
                    viewTransactions({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})
                    
                  }}
                  />
                  
                  <div className="position-relative d-inline-block mr-2">
                    
                    <MosyActionButton
                    source="SmartMessagesProfile"
                    action="more_profile_action_btn"
                    label="More..."
                    icon="ellipsis-v"
                    
                    onClick={(e)=>{
                      
                      const node = document.getElementById("SmartMessages_more_profile_actions");
                      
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
                    id="SmartMessages_more_profile_actions"
                    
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
                        smart_messagesNode?.primkey ? (
                          
                          <span>{`Smart Messages / ${smart_messagesNode?.related_record_id}`}</span>
                          
                        ) : customProfileData?.SmartMessagesTitle ? (
                          
                          <span>{customProfileData.SmartMessagesTitle}</span>
                          
                        ) : (
                          
                          <span>New Smart Messages</span>
                          
                        )}
                        - advanced options
                        
                      </h6>
                      
                      <button
                      type="button"
                      aria-label="Close"
                      
                      onClick={()=>{
                        document.getElementById("SmartMessages_more_profile_actions").style.display = "none";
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
                    document.getElementById("SmartMessages_more_profile_actions").style.display = "none";
                  }}
                  >
                  
                  <div className="row m-0 align-items-center">
                    
                    
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="SmartMessagesProfile"
                      action="view_payment_request_profile_action_btn"
                      label="View Payment Request"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewSmartPaymentRequests({childCol:`recordId`,parentColVal:smart_messagesNode.related_record_id,parentName:smart_messagesNode.recipient_name})
                        
                      }}
                      />
                    </div>
                    
                  </div>
                  
                </div>
                
              </div>
              
            </div>
          </>
        )}
        
        {paramSmartMessagesUptoken && showNavigationIsle && (
          <>
          
          <DeleteButton
          src="SmartMessagesMainProfilePage"
          tableName="smart_messages"
          uptoken={paramSmartMessagesUptoken}
          stateItemSetters={stateItemSetters}
          parentStateSetters={parentStateSetters}
          router={router}
          onDelete={popDeleteDialog}
          />
          
          
          <AddNewButton
          src="SmartMessagesMainProfilePage"
          tableName="smart_messages"
          link="./profile"
          label="New Smart Messages"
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
            
            <MosySmartField
            module="smart_messages"
            field="message_number"
            label="Message Number"
            value={smart_messagesNode?.message_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            <LiveSearchDropdown
            apiEndpoint={apiRoutes.smartpaymentrequests.base}
            tblName="smart_payment_requests"
            parentTable="smart_messages"
            inputName="_smart_payment_requests_request_title_related_record_id"
            hiddenInputName="related_record_id"
            valueField="record_id"
            displayField="request_title"
            label="Request Title"
            defaultValue={{ record_id: smart_messagesNode?.related_record_id || "", request_title: smart_messagesNode?._smart_payment_requests_request_title_related_record_id || "" }}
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
            module="smart_messages"
            field="recipient_name"
            label="Recipient Name"
            value={smart_messagesNode?.recipient_name || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="recipient_phone"
            label="Recipient Phone"
            value={smart_messagesNode?.recipient_phone || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="recipient_email"
            label="Recipient Email"
            value={smart_messagesNode?.recipient_email || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="message_channel"
            label="Message Channel"
            value={smart_messagesNode?.message_channel || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="message_subject"
            label="Message Subject"
            value={smart_messagesNode?.message_subject || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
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
            module="smart_messages"
            field="message_content"
            label="Message Content"
            value={smart_messagesNode?.message_content || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="message_status"
            label="Message Status"
            value={smart_messagesNode?.message_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="delivery_status"
            label="Delivery Status"
            value={smart_messagesNode?.delivery_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Request Source</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.smartmessages.base}
              idField="primkey"
              labelField="request_source"
              inputName="request_source"
              label="Request Source"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={smart_messagesNode?.request_source || ""}
              />
            </div>
            
            
            <MosySmartField
            module="smart_messages"
            field="request_id"
            label="Request Id"
            value={smart_messagesNode?.request_id || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="sent_by"
            label="Sent By"
            value={smart_messagesNode?.sent_by || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="scheduled_for"
            label="Scheduled For"
            value={smart_messagesNode?.scheduled_for || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="sent_on"
            label="Sent On"
            value={smart_messagesNode?.sent_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="delivered_on"
            label="Delivered On"
            value={smart_messagesNode?.delivered_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="read_on"
            label="Read On"
            value={smart_messagesNode?.read_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="failed_on"
            label="Failed On"
            value={smart_messagesNode?.failed_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="failure_reason"
            label="Failure Reason"
            value={smart_messagesNode?.failure_reason || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="created_on"
            label="Created On"
            value={smart_messagesNode?.created_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="created_at"
            label="Created At"
            value={smart_messagesNode?.created_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="smart_messages"
            field="updated_at"
            label="Updated At"
            value={smart_messagesNode?.updated_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
            />
            
          </div>
          
          <div className="col-md-12 text-center">
            <SubmitButtons
            src="SmartMessagesMainProfilePage"
            tblName="smart_messages"
            extraClass="optional-custom-class"
            
            />
          </div>
        </div></div>
        {/*    Input cells section isle      */}
      </div>
      
      <section className="hive_control">
        <input type="hidden" id="smart_messages_dataNode" name="smart_messages_dataNode" value={paramSmartMessagesUptoken}/>
        <input type="hidden" id="smart_messages_mosy_action" name="smart_messages_mosy_action" value={smartMessagesActionStatus}/>
      </section>
      
      
    </div>
    
  </form>
  
  
  <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
    {/*<hive_mini_list/>*/}
    
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      title={`User Profile`}
      source="smart_messages_AppUsersProfile"
      component={AppUsersProfile}
      table="smart_messages"
      key={`AppUsersProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : appUsersCustomProfileQuery,
        hostParent : "SmartMessagesProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_messages_recipient_name_record_id:smart_messagesNode?.recipient_name,
          record_id:smart_messagesNode?.related_record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      title={`Transaction`}
      source="smart_messages_TransactionsProfile"
      component={TransactionsProfile}
      table="smart_messages"
      key={`TransactionsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : transactionsCustomProfileQuery,
        hostParent : "SmartMessagesProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_messages_recipient_name_record_id:smart_messagesNode?.recipient_name,
          record_id:smart_messagesNode?.related_record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateTransactionsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      title={`Payment Request`}
      source="smart_messages_SmartPaymentRequestsProfile"
      component={SmartPaymentRequestsProfile}
      table="smart_messages"
      key={`SmartPaymentRequestsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : smartPaymentRequestsCustomProfileQuery,
        hostParent : "SmartMessagesProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _smart_messages_recipient_name_record_id:smart_messagesNode?.recipient_name,
          record_id:smart_messagesNode?.related_record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateSmartPaymentRequestsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    
    
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../appusers/list?smart_messages_mosyfilter=${btoa(`{recordId:btoa(smart_messagesNode?.related_record_id)    }`)}`}
      title={`User Profile`}
      source="smart_messages_AppUsersList"
      component={AppUsersList}
      table="smart_messages"
      key={`AppUsersList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(smart_messagesNode?.related_record_id)    },
        customProfilePath:"../appusers/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../transactions/list?smart_messages_mosyfilter=${btoa(`{recordId:btoa(smart_messagesNode?.related_record_id)        }`)}`}
      title={`Transaction`}
      source="smart_messages_TransactionsList"
      component={TransactionsList}
      table="smart_messages"
      key={`TransactionsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(smart_messagesNode?.related_record_id)        },
        customProfilePath:"../transactions/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateTransactionsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {smart_messagesNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../smartpaymentrequests/list?smart_messages_mosyfilter=${btoa(`{recordId:btoa(smart_messagesNode?.related_record_id)            }`)}`}
      title={`Payment Request`}
      source="smart_messages_SmartPaymentRequestsList"
      component={SmartPaymentRequestsList}
      table="smart_messages"
      key={`SmartPaymentRequestsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(smart_messagesNode?.related_record_id)            },
        customProfilePath:"../smartpaymentrequests/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateSmartPaymentRequestsEvent,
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

