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
import { inteprateTransactionsFormAction, transactionsProfileData , popDeleteDialog, InteprateTransactionsEvent } from '../dataControl/TransactionsRequestHandler';

//state management
import { useTransactionsState } from '../dataControl/TransactionsStateManager';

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
import {InteprateWalletsEvent} from '../../wallets/dataControl/WalletsRequestHandler';
import WalletsList from '../../wallets/uiControl/WalletsList';
import AppUsersProfile from '../../appusers/uiControl/AppUsersProfile';
import WalletsProfile from '../../wallets/uiControl/WalletsProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from approve-transaction.jsx
import {
  approveTransaction
} from '../logicControl/approve-transaction';

// Imports from reject-transaction.jsx
import {
  rejectTransaction
} from '../logicControl/reject-transaction';

// Imports from mark-completed.jsx
import {
  completeTransaction
} from '../logicControl/mark-completed';

// Imports from send-receipt.jsx
import {
  sendTransactionReceipt
} from '../logicControl/send-receipt';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

// Imports from wallets-automapper.jsx
import {
  viewWallets
} from '../../wallets/logicControl/wallets-automapper';



// export profile

//import minilist component manager
import { MosyProfileSection} from '../../UiControl/dataMapUiControl';


///component access control key
export const MOSY_ACCESS_KEY = "MANAGE_TRANSACTIONS";

//live data detial / profile component

export default function TransactionsProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="TransactionsMainProfilePage",
    parentProfileItemId = "TransactionsProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage Transactions states
  const [stateItem, stateItemSetters] = useTransactionsState(settersOverrides);
  const transactionsNode = stateItem.transactionsNode
  
  // -- basic states --//
  const paramTransactionsUptoken  = stateItem.transactionsUptoken
  const transactionsActionStatus = stateItem.transactionsActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setTransactionsNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postTransactionsFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateTransactionsFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postTransactionsFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("TransactionsProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    transactionsProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setAppUsersCustomProfileQuery Script
  const setAppUsersCustomProfileQuery = stateItemSetters.setAppUsersCustomProfileQuery;
  const appUsersCustomProfileQuery =  stateItem.appUsersCustomProfileQuery;
  
  useEffect(() => {
    if (transactionsNode?.primkey && setAppUsersCustomProfileQuery) {
      
      const query = {recordId:btoa(transactionsNode?.user_id)    };
      
      const tokenUrl = mosyUrlParam("app_users_dataNode")
      
      if(!tokenUrl)
      {
        setAppUsersCustomProfileQuery(query);
      }
      
    }
  }, [transactionsNode, setAppUsersCustomProfileQuery]);
  
  //setWalletsCustomProfileQuery Script
  const setWalletsCustomProfileQuery = stateItemSetters.setWalletsCustomProfileQuery;
  const walletsCustomProfileQuery =  stateItem.walletsCustomProfileQuery;
  
  useEffect(() => {
    if (transactionsNode?.primkey && setWalletsCustomProfileQuery) {
      
      const query = {recordId:btoa(transactionsNode?.destination_wallet_id)        };
      
      const tokenUrl = mosyUrlParam("wallets_dataNode")
      
      if(!tokenUrl)
      {
        setWalletsCustomProfileQuery(query);
      }
      
    }
  }, [transactionsNode, setWalletsCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="TransactionsProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postTransactionsFormData} encType="multipart/form-data" id="transactions_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  transactionsNode?.primkey ? (
                    
                    <span>{`Transactions / ${transactionsNode?.user_id}`}</span>
                    
                  ) : customProfileData?.TransactionsTitle ? (
                    
                    <span>{customProfileData.TransactionsTitle}</span>
                    
                  ) : (
                    
                    <span>New Transactions</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramTransactionsUptoken && (
                    <DeleteButton
                    src="TransactionsMainProfilePage"
                    tableName="transactions"
                    uptoken={paramTransactionsUptoken}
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
                
                
                
                {paramTransactionsUptoken && (
                  <>
                  
                  <MosyActionButton
                  source="TransactionsProfile"
                  action="transactions_DataMap_approveTransaction_btn"
                  label="Approve Transaction"
                  icon="check-circle"
                  
                  onClick={()=>{
                    
                    approveTransaction({
                      
                      title: `Approve transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "transactions",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: 'transaction_status|Approved',
                      
                      profileDataNode: transactionsNode,
                      
                      dataInterpreter: InteprateTransactionsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="TransactionsProfile"
                  action="transactions_DataMap_rejectTransaction_btn"
                  label="Reject Transaction"
                  icon="x-circle"
                  
                  onClick={()=>{
                    
                    rejectTransaction({
                      
                      title: `Reject transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "transactions",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: 'transaction_status|Rejected',
                      
                      profileDataNode: transactionsNode,
                      
                      dataInterpreter: InteprateTransactionsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="TransactionsProfile"
                  action="transactions_DataMap_completeTransaction_btn"
                  label="Mark Completed"
                  icon="badge-check"
                  
                  onClick={()=>{
                    
                    completeTransaction({
                      
                      title: `Complete transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "transactions",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: 'transaction_status|Completed',
                      
                      profileDataNode: transactionsNode,
                      
                      dataInterpreter: InteprateTransactionsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="TransactionsProfile"
                  action="transactions_SmartMsg_sendTransactionReceipt_btn"
                  label="Send Receipt"
                  icon="send"
                  
                  onClick={()=>{
                    
                    sendTransactionReceipt({
                      
                      profileDataNode:
                      {
                        tel : transactionsNode?.user_phone,
                        email : transactionsNode?.user_email,
                        record_id : transactionsNode?.record_id,
                        
                      },
                      
                      uiOptions:
                      {
                        title:`Send receipt`,
                        modalTitle:`Transaction Receipt`,
                        subject:`Your transaction has been processed.`,
                        message:``
                      }
                      
                    });
                    
                  }}
                  />
                  
                  <div className="position-relative d-inline-block mr-2">
                    
                    <MosyActionButton
                    source="TransactionsProfile"
                    action="more_profile_action_btn"
                    label="More..."
                    icon="ellipsis-v"
                    
                    onClick={(e)=>{
                      
                      const node = document.getElementById("Transactions_more_profile_actions");
                      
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
                    id="Transactions_more_profile_actions"
                    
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
                        transactionsNode?.primkey ? (
                          
                          <span>{`Transactions / ${transactionsNode?.user_id}`}</span>
                          
                        ) : customProfileData?.TransactionsTitle ? (
                          
                          <span>{customProfileData.TransactionsTitle}</span>
                          
                        ) : (
                          
                          <span>New Transactions</span>
                          
                        )}
                        - advanced options
                        
                      </h6>
                      
                      <button
                      type="button"
                      aria-label="Close"
                      
                      onClick={()=>{
                        document.getElementById("Transactions_more_profile_actions").style.display = "none";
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
                    document.getElementById("Transactions_more_profile_actions").style.display = "none";
                  }}
                  >
                  
                  <div className="row m-0 align-items-center">
                    
                    
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="TransactionsProfile"
                      action="view_user_profile_profile_action_btn"
                      label="View User Profile"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewAppUsers({childCol:`recordId`,parentColVal:transactionsNode.user_id,parentName:transactionsNode.transaction_number})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="TransactionsProfile"
                      action="view_destination_wallet_profile_action_btn"
                      label="View Destination Wallet"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewWallets({childCol:`recordId`,parentColVal:transactionsNode.destination_wallet_id,parentName:transactionsNode.transaction_number})
                        
                      }}
                      />
                    </div>
                    
                  </div>
                  
                </div>
                
              </div>
              
            </div>
          </>
        )}
        
        {paramTransactionsUptoken && showNavigationIsle && (
          <>
          
          <DeleteButton
          src="TransactionsMainProfilePage"
          tableName="transactions"
          uptoken={paramTransactionsUptoken}
          stateItemSetters={stateItemSetters}
          parentStateSetters={parentStateSetters}
          router={router}
          onDelete={popDeleteDialog}
          />
          
          
          <AddNewButton
          src="TransactionsMainProfilePage"
          tableName="transactions"
          link="./profile"
          label="New Transactions"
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
            module="transactions"
            field="transaction_number"
            label="Transaction Number"
            value={transactionsNode?.transaction_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            <LiveSearchDropdown
            apiEndpoint={apiRoutes.appusers.base}
            tblName="app_users"
            parentTable="transactions"
            inputName="_app_users_full_name_user_id"
            hiddenInputName="user_id"
            valueField="record_id"
            displayField="full_name"
            label="Full Name"
            defaultValue={{ record_id: transactionsNode?.user_id || "", full_name: transactionsNode?._app_users_full_name_user_id || "" }}
            onSelect={(id) => console.log("Just the ID:", id)}
            onSelectFull={(dataRes) =>  console.log("Data seleted")}
            onInputChange={handleInputChange}
            defaultColSize={`col-md-4 hive_data_cell  hive_data_cell ${
              customProfileData?.user_id
              ? 'd-none'
              : ''
            }`}
            context={{hostParent : hostParent}}
            />
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Transaction Type</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.transactions.base}
              idField="primkey"
              labelField="transaction_type"
              inputName="transaction_type"
              label="Transaction Type"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={transactionsNode?.transaction_type || ""}
              />
            </div>
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Source Wallet Id</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.transactions.base}
              idField="primkey"
              labelField="source_wallet_id"
              inputName="source_wallet_id"
              label="Source Wallet Id"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={transactionsNode?.source_wallet_id || ""}
              />
            </div>
            
            <LiveSearchDropdown
            apiEndpoint={apiRoutes.wallets.base}
            tblName="wallets"
            parentTable="transactions"
            inputName="_wallets_wallet_number_destination_wallet_id"
            hiddenInputName="destination_wallet_id"
            valueField="record_id"
            displayField="wallet_number"
            label="Wallet Number"
            defaultValue={{ record_id: transactionsNode?.destination_wallet_id || "", wallet_number: transactionsNode?._wallets_wallet_number_destination_wallet_id || "" }}
            onSelect={(id) => console.log("Just the ID:", id)}
            onSelectFull={(dataRes) =>  console.log("Data seleted")}
            onInputChange={handleInputChange}
            defaultColSize={`col-md-4 hive_data_cell  hive_data_cell ${
              customProfileData?.destination_wallet_id
              ? 'd-none'
              : ''
            }`}
            context={{hostParent : hostParent}}
            />
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Source Currency</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.transactions.base}
              idField="primkey"
              labelField="source_currency"
              inputName="source_currency"
              label="Source Currency"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={transactionsNode?.source_currency || ""}
              />
            </div>
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Destination Currency</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.transactions.base}
              idField="primkey"
              labelField="destination_currency"
              inputName="destination_currency"
              label="Destination Currency"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={transactionsNode?.destination_currency || ""}
              />
            </div>
            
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
            module="transactions"
            field="amount"
            label="Amount"
            value={transactionsNode?.amount || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="exchange_rate"
            label="Exchange Rate"
            value={transactionsNode?.exchange_rate || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="converted_amount"
            label="Converted Amount"
            value={transactionsNode?.converted_amount || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="transaction_fee"
            label="Transaction Fee"
            value={transactionsNode?.transaction_fee || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="reference_number"
            label="Reference Number"
            value={transactionsNode?.reference_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="transaction_notes"
            label="Transaction Notes"
            value={transactionsNode?.transaction_notes || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="textarea"
            cellOverrides={{additionalClass: "col-md-12 hive_data_cell"}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="transaction_status"
            label="Transaction Status"
            value={transactionsNode?.transaction_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="completed_on"
            label="Completed On"
            value={transactionsNode?.completed_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="date"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="created_on"
            label="Created On"
            value={transactionsNode?.created_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="created_at"
            label="Created At"
            value={transactionsNode?.created_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="transactions"
            field="updated_at"
            label="Updated At"
            value={transactionsNode?.updated_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
            />
            
          </div>
          
          <div className="col-md-12 text-center">
            <SubmitButtons
            src="TransactionsMainProfilePage"
            tblName="transactions"
            extraClass="optional-custom-class"
            
            />
          </div>
        </div></div>
        {/*    Input cells section isle      */}
      </div>
      
      <section className="hive_control">
        <input type="hidden" id="transactions_dataNode" name="transactions_dataNode" value={paramTransactionsUptoken}/>
        <input type="hidden" id="transactions_mosy_action" name="transactions_mosy_action" value={transactionsActionStatus}/>
      </section>
      
      
    </div>
    
  </form>
  
  
  <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
    {/*<hive_mini_list/>*/}
    
    {transactionsNode?.primkey && (
      <MosyProfileSection
      title={`User Profile`}
      source="transactions_AppUsersProfile"
      component={AppUsersProfile}
      table="transactions"
      key={`AppUsersProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : appUsersCustomProfileQuery,
        hostParent : "TransactionsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _transactions_transaction_number_record_id:transactionsNode?.transaction_number,
          record_id:transactionsNode?.user_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {transactionsNode?.primkey && (
      <MosyProfileSection
      title={`Destination Wallet`}
      source="transactions_WalletsProfile"
      component={WalletsProfile}
      table="transactions"
      key={`WalletsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : walletsCustomProfileQuery,
        hostParent : "TransactionsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _transactions_transaction_number_record_id:transactionsNode?.transaction_number,
          record_id:transactionsNode?.destination_wallet_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateWalletsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    
    
    {transactionsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../appusers/list?transactions_mosyfilter=${btoa(`{recordId:btoa(transactionsNode?.user_id)    }`)}`}
      title={`User Profile`}
      source="transactions_AppUsersList"
      component={AppUsersList}
      table="transactions"
      key={`AppUsersList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(transactionsNode?.user_id)    },
        customProfilePath:"../appusers/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {transactionsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../wallets/list?transactions_mosyfilter=${btoa(`{recordId:btoa(transactionsNode?.destination_wallet_id)        }`)}`}
      title={`Destination Wallet`}
      source="transactions_WalletsList"
      component={WalletsList}
      table="transactions"
      key={`WalletsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(transactionsNode?.destination_wallet_id)        },
        customProfilePath:"../wallets/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateWalletsEvent,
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

