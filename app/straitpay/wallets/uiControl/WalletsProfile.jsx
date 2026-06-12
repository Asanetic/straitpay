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
import { inteprateWalletsFormAction, walletsProfileData , popDeleteDialog, InteprateWalletsEvent } from '../dataControl/WalletsRequestHandler';

//state management
import { useWalletsState } from '../dataControl/WalletsStateManager';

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
import AppUsersProfile from '../../appusers/uiControl/AppUsersProfile';
import TransactionsProfile from '../../transactions/uiControl/TransactionsProfile';
// ════════════════════════════════════════════════════════════════
// PROFILE PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from deposit-funds.jsx
import {
  depositFunds
} from '../logicControl/deposit-funds';

// Imports from withdraw-funds.jsx
import {
  withdrawFunds
} from '../logicControl/withdraw-funds';

// Imports from transfer-funds.jsx
import {
  transferFunds
} from '../logicControl/transfer-funds';

// Imports from freeze-wallet.jsx
import {
  freezeWallet
} from '../logicControl/freeze-wallet';

// Imports from activate-wallet.jsx
import {
  activateWallet
} from '../logicControl/activate-wallet';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

// Imports from transactions-automapper.jsx
import {
  viewTransactions
} from '../../transactions/logicControl/transactions-automapper';



// export profile

//import minilist component manager
import { MosyProfileSection} from '../../UiControl/dataMapUiControl';


///component access control key
export const MOSY_ACCESS_KEY = "MANAGE_WALLETS";

//live data detial / profile component

export default function WalletsProfile({ dataIn = {}, dataOut = {} }) {
  
  //initiate data exchange manifest
  //incoming data from parent
  const {
    showNavigationIsle = true,
    customQueryStr = "",
    backToList="./list",
    parentUseEffectKey = "",
    parentStateSetters=null,
    customProfileData={},
    hostParent="WalletsMainProfilePage",
    parentProfileItemId = "WalletsProfileTray"
    
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey,   activeScrollId : parentProfileItemId}
  
  //manage Wallets states
  const [stateItem, stateItemSetters] = useWalletsState(settersOverrides);
  const walletsNode = stateItem.walletsNode
  
  // -- basic states --//
  const paramWalletsUptoken  = stateItem.walletsUptoken
  const walletsActionStatus = stateItem.walletsActionStatus
  const snackMessage = stateItem.snackMessage
  const activeScrollId = stateItem.activeScrollId
  
  //const snackOnDone = stateItem.snackOnDone
  
  const localEventSignature = stateItem.localEventSignature
  
  const handleInputChange = mosyFormInputHandler(stateItemSetters.setWalletsNode);
  
  //use route navigation system
  const router = useRouter();
  
  //manage post form
  function postWalletsFormData(e) {
    
    MosyNotify({message: "Sending request",icon:"send"})
    
    inteprateWalletsFormAction(e, stateItemSetters).then(response=>{
      
      setChildDataOut({
        
        actionName : response.actionName,
        dataToken : response.newToken,
        actionsSource : "postWalletsFormData",
        setters :{
          
          childStateSetters: stateItemSetters,
          parentStateSetters: parentStateSetters
          
        }
        
      })
      
      //focus on this form on submission
      stateItemSetters.setActiveScrollId("WalletsProfileTray")
      mosyScrollTo(activeScrollId)
      
      closeMosyModal()
      
    })
    
  }
  
  useEffect(() => {
    
    walletsProfileData(customQueryStr, stateItemSetters, router, customProfileData)
    
    mosyScrollTo(activeScrollId)
    
  }, [localEventSignature]);
  
  
  
  //child queries use effect
  
  //setAppUsersCustomProfileQuery Script
  const setAppUsersCustomProfileQuery = stateItemSetters.setAppUsersCustomProfileQuery;
  const appUsersCustomProfileQuery =  stateItem.appUsersCustomProfileQuery;
  
  useEffect(() => {
    if (walletsNode?.primkey && setAppUsersCustomProfileQuery) {
      
      const query = {recordId:btoa(walletsNode?.user_id)    };
      
      const tokenUrl = mosyUrlParam("app_users_dataNode")
      
      if(!tokenUrl)
      {
        setAppUsersCustomProfileQuery(query);
      }
      
    }
  }, [walletsNode, setAppUsersCustomProfileQuery]);
  
  //setTransactionsCustomProfileQuery Script
  const setTransactionsCustomProfileQuery = stateItemSetters.setTransactionsCustomProfileQuery;
  const transactionsCustomProfileQuery =  stateItem.transactionsCustomProfileQuery;
  
  useEffect(() => {
    if (walletsNode?.primkey && setTransactionsCustomProfileQuery) {
      
      const query = {destinationWalletId:btoa(walletsNode?.record_id)        };
      
      const tokenUrl = mosyUrlParam("transactions_dataNode")
      
      if(!tokenUrl)
      {
        setTransactionsCustomProfileQuery(query);
      }
      
    }
  }, [walletsNode, setTransactionsCustomProfileQuery]);
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className="p-0 col-md-12 text-center row justify-content-center m-0  " id="WalletsProfileTray">
      {/* ================== Start Feature Section========================== ------*/}
      
      
      <div className="col-md-12 rounded text-left p-2 mb-0  bg-white ">
        <div className={` profile_container col-md-12 m-0 p-0  ${showNavigationIsle &&("pr-lg-4 pl-lg-4 m-0")}`}>
          <form onSubmit={postWalletsFormData} encType="multipart/form-data" id="wallets_profile_form">
            
            {/*    Title isle      */}
            <div className="col-md-12 pt-4 p-0 hive_profile_title_top d-lg-none" id=""></div>
            <h3 className="col-md-12 title_text text-left p-0 pt-3 hive_profile_title row justify-content-center m-0 ">
              <div className="col m-0 p-0 pb-3">
                
                {
                  walletsNode?.primkey ? (
                    
                    <span>{`Wallets / ${walletsNode?.wallet_number}`}</span>
                    
                  ) : customProfileData?.WalletsTitle ? (
                    
                    <span>{customProfileData.WalletsTitle}</span>
                    
                  ) : (
                    
                    <span>New Wallets</span>
                    
                  )}
                  
                </div>
                <>{!showNavigationIsle && (<div className="col m-0 p-0 text-right ">
                  {paramWalletsUptoken && (
                    <DeleteButton
                    src="WalletsMainProfilePage"
                    tableName="wallets"
                    uptoken={paramWalletsUptoken}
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
                
                
                
                {paramWalletsUptoken && (
                  <>
                  
                  <MosyActionButton
                  source="WalletsProfile"
                  action="wallets_DataMap_depositFunds_btn"
                  label="Deposit Funds"
                  icon="plus-circle"
                  
                  onClick={()=>{
                    
                    depositFunds({
                      
                      title: `Create deposit transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "wallets",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: "wallets:record_id|source_wallet_id:record_id",
                      
                      profileDataNode: walletsNode,
                      
                      dataInterpreter: InteprateWalletsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="WalletsProfile"
                  action="wallets_DataMap_withdrawFunds_btn"
                  label="Withdraw Funds"
                  icon="minus-circle"
                  
                  onClick={()=>{
                    
                    withdrawFunds({
                      
                      title: `Create withdrawal transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "wallets",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: "wallets:record_id|source_wallet_id:record_id",
                      
                      profileDataNode: walletsNode,
                      
                      dataInterpreter: InteprateWalletsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="WalletsProfile"
                  action="wallets_DataMap_transferFunds_btn"
                  label="Transfer Funds"
                  icon="exchange"
                  
                  onClick={()=>{
                    
                    transferFunds({
                      
                      title: `Create transfer transaction`,
                      
                      component: TransactionsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "wallets",
                      
                      destTable: "transactions",
                      
                      fieldsetstr: "wallets:record_id|source_wallet_id:record_id",
                      
                      profileDataNode: walletsNode,
                      
                      dataInterpreter: InteprateWalletsEvent
                      
                    })
                    
                  }}
                  />
                  <MosyActionButton
                  source="WalletsProfile"
                  action="wallets_DataMap_freezeWallet_btn"
                  label="Freeze Wallet"
                  icon="lock"
                  
                  onClick={()=>{
                    
                    freezeWallet({
                      
                      title: `Freeze wallet`,
                      
                      component: WalletsProfile,
                      
                      stateitemsetters: stateItemSetters,
                      
                      parentTable: "wallets",
                      
                      destTable: "wallets",
                      
                      fieldsetstr: 'wallet_status|Frozen',
                      
                      profileDataNode: walletsNode,
                      
                      dataInterpreter: InteprateWalletsEvent
                      
                    })
                    
                  }}
                  />
                  
                  <div className="position-relative d-inline-block mr-2">
                    
                    <MosyActionButton
                    source="WalletsProfile"
                    action="more_profile_action_btn"
                    label="More..."
                    icon="ellipsis-v"
                    
                    onClick={(e)=>{
                      
                      const node = document.getElementById("Wallets_more_profile_actions");
                      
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
                    id="Wallets_more_profile_actions"
                    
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
                        walletsNode?.primkey ? (
                          
                          <span>{`Wallets / ${walletsNode?.wallet_number}`}</span>
                          
                        ) : customProfileData?.WalletsTitle ? (
                          
                          <span>{customProfileData.WalletsTitle}</span>
                          
                        ) : (
                          
                          <span>New Wallets</span>
                          
                        )}
                        - advanced options
                        
                      </h6>
                      
                      <button
                      type="button"
                      aria-label="Close"
                      
                      onClick={()=>{
                        document.getElementById("Wallets_more_profile_actions").style.display = "none";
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
                    document.getElementById("Wallets_more_profile_actions").style.display = "none";
                  }}
                  >
                  
                  <div className="row m-0 align-items-center">
                    
                    
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="WalletsProfile"
                      action="wallets_DataMap_activateWallet_btn"
                      label="Activate Wallet"
                      icon="unlock"
                      
                      onClick={()=>{
                        
                        activateWallet({
                          
                          title: `Activate wallet`,
                          
                          component: WalletsProfile,
                          
                          stateitemsetters: stateItemSetters,
                          
                          parentTable: "wallets",
                          
                          destTable: "wallets",
                          
                          fieldsetstr: 'wallet_status|Active',
                          
                          profileDataNode: walletsNode,
                          
                          dataInterpreter: InteprateWalletsEvent
                          
                        })
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="WalletsProfile"
                      action="view_user_profile_profile_action_btn"
                      label="View User Profile"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewAppUsers({childCol:`recordId`,parentColVal:walletsNode.user_id,parentName:walletsNode.wallet_number})
                        
                      }}
                      />
                    </div>
                    <div className="col-auto p-1">
                      
                      <MosyActionButton
                      source="WalletsProfile"
                      action="view_incoming_transactions_profile_action_btn"
                      label="View Incoming Transactions"
                      icon="list"
                      
                      onClick={()=>{
                        
                        viewTransactions({childCol:`destinationWalletId`,parentColVal:walletsNode.record_id,parentName:walletsNode.wallet_number})
                        
                      }}
                      />
                    </div>
                    
                  </div>
                  
                </div>
                
              </div>
              
            </div>
          </>
        )}
        
        {paramWalletsUptoken && showNavigationIsle && (
          <>
          
          <DeleteButton
          src="WalletsMainProfilePage"
          tableName="wallets"
          uptoken={paramWalletsUptoken}
          stateItemSetters={stateItemSetters}
          parentStateSetters={parentStateSetters}
          router={router}
          onDelete={popDeleteDialog}
          />
          
          
          <AddNewButton
          src="WalletsMainProfilePage"
          tableName="wallets"
          link="./profile"
          label="New Wallets"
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
            apiEndpoint={apiRoutes.appusers.base}
            tblName="app_users"
            parentTable="wallets"
            inputName="_app_users_full_name_user_id"
            hiddenInputName="user_id"
            valueField="record_id"
            displayField="full_name"
            label="Full Name"
            defaultValue={{ record_id: walletsNode?.user_id || "", full_name: walletsNode?._app_users_full_name_user_id || "" }}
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
            
            <MosySmartField
            module="wallets"
            field="wallet_number"
            label="Wallet Number"
            value={walletsNode?.wallet_number || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <div className="form-group col-md-4 hive_data_cell ">
              <label className="d-none">Currency Code</label>
              
              <SmartDropdown
              apiEndpoint={apiRoutes.wallets.base}
              idField="primkey"
              labelField="currency_code"
              inputName="currency_code"
              label="Currency Code"
              onSelect={(val) => console.log('Selected:', val)}
              defaultValue={walletsNode?.currency_code || ""}
              />
            </div>
            
            
            <MosySmartField
            module="wallets"
            field="wallet_balance"
            label="Wallet Balance"
            value={walletsNode?.wallet_balance || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="wallets"
            field="wallet_status"
            label="Wallet Status"
            value={walletsNode?.wallet_status || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="text"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="wallets"
            field="created_on"
            label="Created On"
            value={walletsNode?.created_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="wallets"
            field="updated_on"
            label="Updated On"
            value={walletsNode?.updated_on || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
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
            module="wallets"
            field="created_at"
            label="Created At"
            value={walletsNode?.created_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell "}}
            />
            
            
            <MosySmartField
            module="wallets"
            field="updated_at"
            label="Updated At"
            value={walletsNode?.updated_at || ""}
            onChange={handleInputChange}
            context={{ hostParent: hostParent  }}
            inputOverrides={{}}
            type="datetime-local"
            cellOverrides={{additionalClass: "col-md-4 hive_data_cell  d-none"}}
            />
            
          </div>
          
          <div className="col-md-12 text-center">
            <SubmitButtons
            src="WalletsMainProfilePage"
            tblName="wallets"
            extraClass="optional-custom-class"
            
            />
          </div>
        </div></div>
        {/*    Input cells section isle      */}
      </div>
      
      <section className="hive_control">
        <input type="hidden" id="wallets_dataNode" name="wallets_dataNode" value={paramWalletsUptoken}/>
        <input type="hidden" id="wallets_mosy_action" name="wallets_mosy_action" value={walletsActionStatus}/>
      </section>
      
      
    </div>
    
  </form>
  
  
  <div className="row justify-content-center m-0 pr-lg-1 pl-lg-1 pt-0 col-md-12" id="">
    {/*<hive_mini_list/>*/}
    
    {walletsNode?.primkey && (
      <MosyProfileSection
      title={`User Profile`}
      source="wallets_AppUsersProfile"
      component={AppUsersProfile}
      table="wallets"
      key={`AppUsersProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : appUsersCustomProfileQuery,
        hostParent : "WalletsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _wallets_wallet_number_record_id:walletsNode?.wallet_number,
          record_id:walletsNode?.user_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    {walletsNode?.primkey && (
      <MosyProfileSection
      title={`Incoming Transactions`}
      source="wallets_TransactionsProfile"
      component={TransactionsProfile}
      table="wallets"
      key={`TransactionsProfile-${localEventSignature}`}
      dataIn={{
        
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        customQueryStr : transactionsCustomProfileQuery,
        hostParent : "WalletsProfile",
        parentProfileItemId : activeScrollId,
        customProfileData : {
          _wallets_wallet_number_destination_wallet_id:walletsNode?.wallet_number,
          destination_wallet_id:walletsNode?.record_id
        }
        
      }}
      
      dataOut={{
        
        setChildDataOut: InteprateTransactionsEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
        
      }}
      />
      
    )}
    
    
    {walletsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../appusers/list?wallets_mosyfilter=${btoa(`{recordId:btoa(walletsNode?.user_id)    }`)}`}
      title={`User Profile`}
      source="wallets_AppUsersList"
      component={AppUsersList}
      table="wallets"
      key={`AppUsersList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {recordId:btoa(walletsNode?.user_id)    },
        customProfilePath:"../appusers/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateAppUsersEvent,
        setChildDataOutSignature: (sig) => console.log("Signature changed:", sig),
      }}
      />
    )}
    
    {walletsNode?.primkey && (
      <MosyProfileSection
      viewAllLink={`../transactions/list?wallets_mosyfilter=${btoa(`{destinationWalletId:btoa(walletsNode?.record_id)        }`)}`}
      title={`Incoming Transactions`}
      source="wallets_TransactionsList"
      component={TransactionsList}
      table="wallets"
      key={`TransactionsList-${localEventSignature}`}
      dataIn={{
        parentStateSetters : stateItemSetters,
        parentUseEffectKey : localEventSignature,
        showNavigationIsle:false,
        showDataControlSections:false,
        customQueryStr : {destinationWalletId:btoa(walletsNode?.record_id)        },
        customProfilePath:"../transactions/profile"
        
      }}
      
      dataOut={{
        setChildDataOut: InteprateTransactionsEvent,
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

