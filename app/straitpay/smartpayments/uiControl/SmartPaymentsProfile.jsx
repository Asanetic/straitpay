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
import { inteprateSmartPaymentsFormAction, smartPaymentsProfileData , popDeleteDialog, InteprateSmartPaymentsEvent } from '../dataControl/SmartPaymentsRequestHandler';

//state management
import { useSmartPaymentsState } from '../dataControl/SmartPaymentsStateManager';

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

import {InteprateSmartPaymentRequestsEvent} from '../../smartpaymentrequests/dataControl/SmartPaymentRequestsRequestHandler';
import SmartPaymentRequestsList from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsList';
import {InteprateAppUsersEvent} from '../../appusers/dataControl/AppUsersRequestHandler';
import AppUsersList from '../../appusers/uiControl/AppUsersList';
import SmartPaymentRequestsProfile from '../../smartpaymentrequests/uiControl/SmartPaymentRequestsProfile';
import AppUsersProfile from '../../appusers/uiControl/AppUsersProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from send-receipt.jsx
import {
  sendPaymentReceipt
} from '../logicControl/send-receipt';

// Imports from confirm-payment.jsx
import {
  confirmPayment
} from '../logicControl/confirm-payment';

// Imports from smart_payment_requests-automapper.jsx
import {
  viewSmartPaymentRequests
} from '../../smartpaymentrequests/logicControl/smart_payment_requests-automapper';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';



// export profile

//import minilist component manager
import { MosyProfileSection} from '../../UiControl/dataMapUiControl';


///component access control key
export const MOSY_ACCESS_KEY = "MANAGE_SMART_PAYMENTS";

//live data detial / profile component

export default function SmartPaymentsProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="SmartPaymentsMainProfilePage",
    parentProfileItemId = "SmartPaymentsProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage SmartPayments states
  const [stateItem, stateItemSetters] = useSmartPaymentsState(settersOverrides);
  const smart_paymentsNode = stateItem.smartPaymentsNode
  
  // -- basic states --//
  const paramSmartPaymentsUptoken  = stateItem.smartPaymentsUptoken
  const smartPaymentsActionStatus = stateItem.smartPaymentsActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setSmartPaymentsNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postSmartPaymentsFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateSmartPaymentsFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postSmartPaymentsFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("SmartPaymentsProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    smartPaymentsProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setSmartPaymentRequestsCustomProfileQuery Script
  const setSmartPaymentRequestsCustomProfileQuery = stateItemSetters.setSmartPaymentRequestsCustomProfileQuery;
  const smartPaymentRequestsCustomProfileQuery =  stateItem.smartPaymentRequestsCustomProfileQuery;
  
  useEffect(() => {
    if (smart_paymentsNode?.primkey && setSmartPaymentRequestsCustomProfileQuery) {
      
      const query = {requestReference:btoa(smart_paymentsNode?.request_reference)    };
      
      const tokenUrl = mosyUrlParam("smart_payment_requests_dataNode")
      
      if(!tokenUrl)
      {
        setSmartPaymentRequestsCustomProfileQuery(query);
      }
      
    }
  }, [smart_paymentsNode, setSmartPaymentRequestsCustomProfileQuery]);
  
  //setAppUsersCustomProfileQuery Script
  const setAppUsersCustomProfileQuery = stateItemSetters.setAppUsersCustomProfileQuery;
  const appUsersCustomProfileQuery =  stateItem.appUsersCustomProfileQuery;
  
  useEffect(() => {
    if (smart_paymentsNode?.primkey && setAppUsersCustomProfileQuery) {
      
      const query = {recordId:btoa(smart_paymentsNode?.related_record_id)        };
      
      const tokenUrl = mosyUrlParam("app_users_dataNode")
      
      if(!tokenUrl)
      {
        setAppUsersCustomProfileQuery(query);
      }
      
    }
  }, [smart_paymentsNode, setAppUsersCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="SmartPaymentsProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postSmartPaymentsFormData} encType="multipart/form-data" id="smart_payments_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  smart_paymentsNode?.primkey ? (
                    
                    <span>{`Smart Payments / ${smart_paymentsNode?.request_reference}`}</span>
                    
                  ) : customProfileData?.SmartPaymentsTitle ? (
                    
                    <span>{customProfileData.SmartPaymentsTitle}</span>
                    
                  ) : (
                    
                    <span>New Smart Payments</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramSmartPaymentsUptoken && (
                    <DeleteButton
                    src="SmartPaymentsMainProfilePage"
                    tableName="smart_payments"
                    uptoken={paramSmartPaymentsUptoken}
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
                
                
                
                {paramSmartPaymentsUptoken && (
                  <>
                  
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
                  <MosyActionButton
                  source="SmartPaymentsProfile"
                  action="view_request_details_profile_action_btn"
                  label="View Request Details"
                  icon="list"
                  
                  onClick={()=>{
                    
                    viewSmartPaymentRequests({childCol:`requestReference`,parentColVal:smart_paymentsNode.request_reference,parentName:smart_paymentsNode.payment_reference})
                    
                  }}
                  />
                  <MosyActionButton
                  source="SmartPaymentsProfile"
                  action="view_user_profile_profile_action_btn"
                  label="View User Profile"
                  icon="list"
                  
                  onClick={()=>{
                    
                    viewAppUsers({childCol:`recordId`,parentColVal:smart_paymentsNode.related_record_id,parentName:smart_paymentsNode.payment_reference})
                    
                  }}
                  />
                </>
              )}
              
              {paramSmartPaymentsUptoken && showNavigationIsle && (
                <>
                
                <DeleteButton
                src="SmartPaymentsMainProfilePage"
                tableName="smart_payments"
                uptoken={paramSmartPaymentsUptoken}
                stateItemSetters={stateItemSetters}
                parentStateSetters={parentStateSetters}
                router={router}
                onDelete={popDeleteDialog}
                />
                
                
                <AddNewButton
                src="SmartPaymentsMainProfilePage"
                tableName="smart_payments"
                link="./profile"
                label="New Smart Payments"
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
                  module="smart_payments"
                  field="payment_reference"
                  label="Payment Reference"
                  value={smart_paymentsNode?.payment_reference || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  <LiveSearchDropdown
                  apiEndpoint={apiRoutes.smartpaymentrequests.base}
                  tblName="smart_payment_requests"
                  parentTable="smart_payments"
                  inputName="_smart_payment_requests_request_title_request_reference"
                  hiddenInputName="request_reference"
                  valueField="request_reference"
                  displayField="request_title"
                  label="Request Title"
                  defaultValue={{ request_reference: smart_paymentsNode?.request_reference || "", request_title: smart_paymentsNode?._smart_payment_requests_request_title_request_reference || "" }}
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
                  module="smart_payments"
                  field="related_module"
                  label="Related Module"
                  value={smart_paymentsNode?.related_module || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  <LiveSearchDropdown
                  apiEndpoint={apiRoutes.appusers.base}
                  tblName="app_users"
                  parentTable="smart_payments"
                  inputName="_app_users_full_name_related_record_id"
                  hiddenInputName="related_record_id"
                  valueField="record_id"
                  displayField="full_name"
                  label="Full Name"
                  defaultValue={{ record_id: smart_paymentsNode?.related_record_id || "", full_name: smart_paymentsNode?._app_users_full_name_related_record_id || "" }}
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
                  module="smart_payments"
                  field="receipt_number"
                  label="Receipt Number"
                  value={smart_paymentsNode?.receipt_number || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payer_name"
                  label="Payer Name"
                  value={smart_paymentsNode?.payer_name || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payer_phone"
                  label="Payer Phone"
                  value={smart_paymentsNode?.payer_phone || ""}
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
                  module="smart_payments"
                  field="payer_email"
                  label="Payer Email"
                  value={smart_paymentsNode?.payer_email || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <div className="form-group col-md-4 hive_data_cell ">
                    <label className="d-none">Payment Method</label>
                    
                    <SmartDropdown
                    apiEndpoint={apiRoutes.smartpayments.base}
                    idField="primkey"
                    labelField="payment_method"
                    inputName="payment_method"
                    label="Payment Method"
                    onSelect={(val) => console.log('Selected:', val)}
                    defaultValue={smart_paymentsNode?.payment_method || ""}
                    />
                  </div>
                  
                  
                  <div className="form-group col-md-4 hive_data_cell ">
                    <label className="d-none">Payment Channel</label>
                    
                    <SmartDropdown
                    apiEndpoint={apiRoutes.smartpayments.base}
                    idField="primkey"
                    labelField="payment_channel"
                    inputName="payment_channel"
                    label="Payment Channel"
                    onSelect={(val) => console.log('Selected:', val)}
                    defaultValue={smart_paymentsNode?.payment_channel || ""}
                    />
                  </div>
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="transaction_code"
                  label="Transaction Code"
                  value={smart_paymentsNode?.transaction_code || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <div className="form-group col-md-4 hive_data_cell ">
                    <label className="d-none">Currency</label>
                    
                    <SmartDropdown
                    apiEndpoint={apiRoutes.smartpayments.base}
                    idField="primkey"
                    labelField="currency"
                    inputName="currency"
                    label="Currency"
                    onSelect={(val) => console.log('Selected:', val)}
                    defaultValue={smart_paymentsNode?.currency || ""}
                    />
                  </div>
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="amount_paid"
                  label="Amount Paid"
                  value={smart_paymentsNode?.amount_paid || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payment_description"
                  label="Payment Description"
                  value={smart_paymentsNode?.payment_description || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="textarea"
                  cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payment_notes"
                  label="Payment Notes"
                  value={smart_paymentsNode?.payment_notes || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="textarea"
                  cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payment_date"
                  label="Payment Date"
                  value={smart_paymentsNode?.payment_date || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="datetime-local"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="payment_status"
                  label="Payment Status"
                  value={smart_paymentsNode?.payment_status || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="processed_by"
                  label="Processed By"
                  value={smart_paymentsNode?.processed_by || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="text"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="created_on"
                  label="Created On"
                  value={smart_paymentsNode?.created_on || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="datetime-local"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="updated_on"
                  label="Updated On"
                  value={smart_paymentsNode?.updated_on || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="datetime-local"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="created_at"
                  label="Created At"
                  value={smart_paymentsNode?.created_at || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="datetime-local"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
                  />
                  
                  
                  <MosySmartField
                  module="smart_payments"
                  field="updated_at"
                  label="Updated At"
                  value={smart_paymentsNode?.updated_at || ""}
                  onChange={handleInputChange}
                  context={{ hostParent: hostParent  }}
                  inputOverrides={{}}
                  type="datetime-local"
                  cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
                  />
                  
                </div>
                
                <div className="col-md-12 text-center">
                  <SubmitButtons
                  src="SmartPaymentsMainProfilePage"
                  tblName="smart_payments"
                  extraClass="optional-custom-class"
                  
                  />
                </div>
              </div></div>
              {/*    Input cells section isle      */}
            </div>
            
            <section className="hive_control">
              <input type="hidden" id="smart_payments_dataNode" name="smart_payments_dataNode" value={paramSmartPaymentsUptoken}/>
              <input type="hidden" id="smart_payments_mosy_action" name="smart_payments_mosy_action" value={smartPaymentsActionStatus}/>
            </section>
            
            
          </div>
          
        </form>
        
        
        <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
          {/*<hive_mini_list/>*/}
          
          {smart_paymentsNode?.primkey && (
            <MosyProfileSection
            title={`Request Details`}
            source="smart_payments_SmartPaymentRequestsProfile"
            component={SmartPaymentRequestsProfile}
            table="smart_payments"
            key={`SmartPaymentRequestsProfile-${localEventSignature}`}
            dataIn={{
              
              parentStateSetters : stateItemSetters,
              parentUseEffectKey : localEventSignature,
              showNavigationIsle:false,
              customQueryStr : smartPaymentRequestsCustomProfileQuery,
              hostParent : "SmartPaymentsProfile",
              parentProfileItemId : activeScrollId,
              customProfileData : {
                _smart_payments_payment_reference_request_reference:smart_paymentsNode?.payment_reference,
                request_reference:smart_paymentsNode?.request_reference
              }
              
            }}
            
            dataOut={{
              
              setChildDataOut: InteprateSmartPaymentRequestsEvent,
              setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
              
            }}
            />
            
          )}
          {smart_paymentsNode?.primkey && (
            <MosyProfileSection
            title={`User Profile`}
            source="smart_payments_AppUsersProfile"
            component={AppUsersProfile}
            table="smart_payments"
            key={`AppUsersProfile-${localEventSignature}`}
            dataIn={{
              
              parentStateSetters : stateItemSetters,
              parentUseEffectKey : localEventSignature,
              showNavigationIsle:false,
              customQueryStr : appUsersCustomProfileQuery,
              hostParent : "SmartPaymentsProfile",
              parentProfileItemId : activeScrollId,
              customProfileData : {
                _smart_payments_payment_reference_record_id:smart_paymentsNode?.payment_reference,
                record_id:smart_paymentsNode?.related_record_id
              }
              
            }}
            
            dataOut={{
              
              setChildDataOut: InteprateAppUsersEvent,
              setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
              
            }}
            />
            
          )}
          
          
          {smart_paymentsNode?.primkey && (
            <MosyProfileSection
            viewAllLink={`../smartpaymentrequests/list?smart_payments_mosyfilter=${btoa(`{requestReference:btoa(smart_paymentsNode?.request_reference)    }`)}`}
            title={`Request Details`}
            source="smart_payments_SmartPaymentRequestsList"
            component={SmartPaymentRequestsList}
            table="smart_payments"
            key={`SmartPaymentRequestsList-${localEventSignature}`}
            dataIn={{
              parentStateSetters : stateItemSetters,
              parentUseEffectKey : localEventSignature,
              showNavigationIsle:false,
              showDataControlSections:false,
              customQueryStr : {requestReference:btoa(smart_paymentsNode?.request_reference)    },
              customProfilePath:"../smartpaymentrequests/profile"
              
            }}
            
            dataOut={{
              setChildDataOut: InteprateSmartPaymentRequestsEvent,
              setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
            }}
            />
          )}
          
          {smart_paymentsNode?.primkey && (
            <MosyProfileSection
            viewAllLink={`../appusers/list?smart_payments_mosyfilter=${btoa(`{recordId:btoa(smart_paymentsNode?.related_record_id)        }`)}`}
            title={`User Profile`}
            source="smart_payments_AppUsersList"
            component={AppUsersList}
            table="smart_payments"
            key={`AppUsersList-${localEventSignature}`}
            dataIn={{
              parentStateSetters : stateItemSetters,
              parentUseEffectKey : localEventSignature,
              showNavigationIsle:false,
              showDataControlSections:false,
              customQueryStr : {recordId:btoa(smart_paymentsNode?.related_record_id)        },
              customProfilePath:"../appusers/profile"
              
            }}
            
            dataOut={{
              setChildDataOut: InteprateAppUsersEvent,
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

