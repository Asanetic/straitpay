'use client';
//React
import { useEffect, useState ,Fragment } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';


//print utils
import { exportTableToExcel } from '../../../MosyUtils/exportToExcel';
import { mosyPrintToPdf } from '../../../MosyUtils/hiveUtils';


//access control
import {MosyAccessControl} from "../../UiControl/MosyAccessControl"
import {MosyUIGuard } from "../../UiControl/MosyUiGuard"
import { MosySecureFilterEngine  } from "../../DataControl/MosyFilterEngine";
import { mosyBtoa, mosyUpdateUrlParam } from "../../../MosyUtils/hiveUtils";



//custom utils
import { deleteUrlParam, magicTrimText, mosyUrlParam, mosyFormatDateOnly , mosyFormatDateTime, mosyTonum , mosyToggleSelectAllTblRows , mosySelectTblRows } from '../../../MosyUtils/hiveUtils';
import { mosyFilterUrl } from '../../DataControl/MosyFilterEngine';

//list components
import {
  MosySmartDropdownActions,
  AddNewButton,
  MosyActionButton,
  MosyGridRowOptions,
  MosyPaginationUi,
  DeleteButton,
  MosyImageViewer
} from '../../UiControl/componentControl';

import MosySnackWidget from '../../../MosyUtils/MosySnackWidget';

//data
import { loadAppUsersListData, popDeleteDialog, InteprateAppUsersEvent  } from '../dataControl/AppUsersRequestHandler';

//state management
import { useAppUsersState } from '../dataControl/AppUsersStateManager';

import logo from '../../../img/logo/logo.png'; // outside public!

//large text
import ReactMarkdown from 'react-markdown';

//routes manager
///handle routes
import { getApiRoutes } from '../../AppRoutes/apiRoutesHandler';

//custom fuctions
//import {  } from '../../AppCore/coreUtils';

// Use default base root (/)
const apiRoutes = getApiRoutes();
// ════════════════════════════════════════════════════════════════
// LIST PAGE FUNCTION IMPORTS
// ════════════════════════════════════════════════════════════════
// Imports from active-users.jsx
import {
  filterActiveUsers
} from '../logicControl/active-users';

// Imports from suspended-users.jsx
import {
  filterSuspendedUsers
} from '../logicControl/suspended-users';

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



//export list



///component access control key
export const MOSY_ACCESS_KEY = "VIEW_APP_USERS";

//live data list component

export default function AppUsersList({ dataIn = {}, dataOut = {} }) {
  
  //incoming data in from parent
  const {
    customQueryStr = "",
    customProfilePath="./profile",
    showDataControlSections = true,
    parentUseEffectKey = "",
    parentStateSetters=null,
  } = dataIn;
  
  //outgoing data to parent
  const {
    setChildDataOut = () => {},
    setChildDataOutSignature = () => {},
  } = dataOut;
  
  //set default state values
  const settersOverrides  = {localEventSignature : parentUseEffectKey}
  
  //manage AppUsers states
  const [stateItem, stateItemSetters] = useAppUsersState(settersOverrides);
  
  const localEventSignature = stateItem.localEventSignature
  const snackMessage = stateItem.snackMessage
  const snackOnDone = stateItem.snackOnDone
  
  //use route navigation system if need be
  const router = useRouter();
  
  useEffect(() => {
    
    const snackUrlAlert = mosyUrlParam("snack_alert")
    if(snackUrlAlert)
    {
      stateItemSetters.setSnackMessage(snackUrlAlert)
    }
    
    const customFilter = {
      
      ...customQueryStr,
      ...MosySecureFilterEngine("app_users"),
      
    }
    
    
    loadAppUsersListData(customFilter, stateItemSetters);
    
  }, [localEventSignature]);
  
  
  
  function moduleFilterManager(action = "")
  {
    
    
    if(action === "search"){
      
      //reset pagination
      mosyUpdateUrlParam(
        "qapp_users_page",
        "1"
      );
      
      //set url params
      mosyFilterUrl({tableName:"app_users", keyword:stateItem.appUsersQuerySearchStr, reload:false})
      
      // clear input
      document.getElementById(
        "txt_app_users"
      ).value = "";
      
    }
    
    if(action === "refresh")
    {
      //empty Search String
      stateItemSetters.setAppUsersQuerySearchStr("");
      
      //reset pagination
      mosyUpdateUrlParam(
        "qapp_users_page",
        "1"
      );
      
      
      //delete search param var
      deleteUrlParam("qapp_users")
      deleteUrlParam("app_users_mosyfilter")
      
      // clear input
      document.getElementById(
        "txt_app_users"
      ).value = "";
      
      //refresh list
      loadAppUsersListData(customQueryStr, stateItemSetters);
      
    }
    
    //refresh sign
    stateItemSetters.setLocalEventSignature(Date.now())
    
  }
  
  
  //access control managemant
  const [allowed, setAllowed] = useState(null);
  
  useEffect(() => {
    setAllowed(MosyAccessControl(MOSY_ACCESS_KEY));
  }, []);
  
  if (allowed === null) return null;
  if (!allowed) return <MosyUIGuard />;
  
  return (
    
    <div className={`col-md-12  p-0 m-0  ${showDataControlSections && ("main_list_container")}  `} style={{marginTop: "0px", paddingBottom: "0px"}}>
      <form method="post" onSubmit={()=>{mosyFilterUrl({tableName:"app_users", keyword:stateItem.appUsersQuerySearchStr})}} encType="multipart/form-data">
      
      {showDataControlSections && (<div className="row justify-content-end col-md-12 text-right pt-3 pb-3 data_list_section ml-0 mr-0 mb-3 border-bottom pr-0 pl-0" id="">
        <div className="col-md-6 p-0 text-left pt-3 hive_list_title">
          <h6 className="text-muted"><b> App Users </b></h6>
        </div>
        <div className="col-md-6 p-0 text-right hive_list_search_tray">
          <input type="text" id="txt_app_users" name="txt_app_users" className="custom-search-input form-control" placeholder="Search in App Users "
          onChange={(e) => stateItemSetters.setAppUsersQuerySearchStr(e.target.value)}
          />
          <button className="custom-search-botton" id="qapp_users_btn" name="qapp_users_btn" type="button" onClick={() => moduleFilterManager("search")}><i className="fa fa-search mr-1"></i> Go </button>
        </div>
        <div className="col-md-12 pt-5 p-0 hive_list_search_divider" id=""></div>
        <div className="row justify-content-end m-0 p-0 col-md-12 hive_list_action_btn_tray" id="">
          <div className="col-md-5 d-none p-0 text-left hive_list_nav_left_ribbon" id="">
          </div>
          <div className="col-md-12 p-0 hive_list_nav_right_ribbon" id="">
            {/*--<navgation_buttons/>--*/}
            
            <MosyActionButton
            source="AppUsersProfile"
            action="app_users_DataMapQCol_filterActiveUsers_btn"
            label="Active Users"
            icon="check-circle"
            
            onClick={()=>{
              
              filterActiveUsers({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "account_status",
                
                colVal: "Active",
                
                tableName: "app_users",
                
              })
              
            }}
            />
            <MosyActionButton
            source="AppUsersProfile"
            action="app_users_DataMapQCol_filterSuspendedUsers_btn"
            label="Suspended Users"
            icon="pause-circle"
            
            onClick={()=>{
              
              filterSuspendedUsers({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "account_status",
                
                colVal: "Suspended",
                
                tableName: "app_users",
                
              })
              
            }}
            />
            
            
            <AddNewButton src="AppUsersList" link={customProfilePath} label="New App Users" icon="plus-circle" />
            <div
            className="cpointer medium_btn border border_set btn-white hive_list_nav_refresh ml-3"
            
            onClick={() => moduleFilterManager("refresh")}
            >
            <i className="fa fa-refresh mr-1"></i> Refresh
          </div>
        </div>
      </div>
    </div> )}
    
    
    <div className="table-responsive  data-tables bottom_tbl_handler">
      
      <div className="ml-2 cpointer badge p-2 rounded badge-danger mb-3 text-white d-none mosy_msdn" id="mosy_sel_rows_isle" onClick={()=>{loadUsers()}}>
      <i className="fa fa-info-circle mr-2"></i> With (<span id="mosy_sel_rows_count"></span>) selected items | Click for actions
      <input type="hidden" id="mosy_selected_rows" name="mosy_selected_rows" value=""/>
    </div>
    
    
    <div className="text-left m-0 p-0 col-md-12">
      <div className="ml-2 cpointer badge btn_neo p-2 rounded badge-primary mb-3 tbl_print_btn"
      onClick={() => {mosyPrintToPdf({elemId : "app_users_print_card", defaultTitle:"App Users"})}}
      >
      <i className="fa fa-print "></i> Print List
    </div>
    <div className="cpointer p-2 ml-2 badge rounded border border_set badge-whte mb-3 tbl_print_to_excel_btn"
    
    onClick={() => exportTableToExcel("app_users_data_table", "App Users.xlsx")}
    >
    <i className="fa fa-arrow-right "></i> Export to excel
  </div>
</div>
<div className="col-md-12 m-0 p-0" id="app_users_print_card">
  <table className="table table-hover  text-left printTarget" id="app_users_data_table">
    <thead className="text-uppercase">
      <tr>
        <th scope="col">
          
          <input type="checkbox" className="mosy_msdn mr-3 cpointer" id="selectAllCheckboxId" onClick={()=>{mosyToggleSelectAllTblRows();mosySelectTblRows()}}/>
          #</th>
          <th>Profile Photo</th>
          <th scope="col"><b>Account Type</b></th>
          <th scope="col"><b>Business Name</b></th>
          <th scope="col"><b>Full Name</b></th>
          <th scope="col"><b>Phone Number</b></th>
          <th scope="col"><b>Alternative Phone Number</b></th>
          <th scope="col"><b>Email Address</b></th>
          
        </tr>
        
      </thead>
      <tbody>
        {stateItem.appUsersLoading ? (
          <tr>
            <th scope="col">#</th>
            <td colSpan="7" className="text-muted">
              <h5 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-spinner fa-spin"></i> Loading App Users ...</h5>
            </td>
          </tr>
        ) : stateItem.appUsersListData?.length > 0 ? (
          stateItem.appUsersListData.map((listapp_users_result, index) => {
            
            
            
            return(
              <Fragment key={`_row_${listapp_users_result.primkey}`}>
                <tr key={listapp_users_result.primkey}>
                  <td>
                    <div className="table_cell_dropdown">
                      <div className="table_cell_dropbtn">
                        
                        <input type="checkbox" className="select-row mosy_msdn mr-3 cpointer" onClick={()=>{mosySelectTblRows()}} value={listapp_users_result.primkey}/>
                        <b>{listapp_users_result.row_count}</b></div>
                        <div className="table_cell_dropdown-content">
                          <MosySmartDropdownActions
                          tblName="app_users"
                          setters={{
                            
                            childStateSetters: stateItemSetters,
                            parentStateSetters: parentStateSetters
                            
                          }}
                          
                          attributes={`${listapp_users_result.primkey}:${customProfilePath}:false`}
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          
                          />
                          
                          <MosyGridRowOptions
                          src="AppUsersList"
                          action="_user_wallets"
                          label=" User Wallets"
                          icon="list "
                          dataIn={() => viewWallets({childCol:`userId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="AppUsersList"
                          action="_transaction_history"
                          label=" Transaction History"
                          icon="list "
                          dataIn={() => viewTransactions({childCol:`userId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="AppUsersList"
                          action="_payment_requests"
                          label=" Payment Requests"
                          icon="list "
                          dataIn={() => viewSmartPaymentRequests({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="AppUsersList"
                          action="_payments"
                          label=" Payments"
                          icon="list "
                          dataIn={() => viewSmartPayments({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="AppUsersList"
                          action="_message_history"
                          label=" Message History"
                          icon="list "
                          dataIn={() => viewSmartMessages({childCol:`relatedRecordId`,parentColVal:listapp_users_result.record_id,parentName:listapp_users_result.full_name})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                        </div>
                      </div>
                    </td>
                    
                    <td>
                      <MosyImageViewer
                      media={`/api/mediaroom?media=${btoa((listapp_users_result.profile_photo || ""))}`}
                      mediaRoot={""}
                      defaultLogo={logo.src}
                      imageClass="small_thumbnail"
                      />
                    </td>
                    <td scope="col"><span title={listapp_users_result.account_type}>{magicTrimText(listapp_users_result.account_type, 70)}</span></td>
                    <td scope="col"><span title={listapp_users_result.business_name}>{magicTrimText(listapp_users_result.business_name, 70)}</span></td>
                    <td scope="col"><span title={listapp_users_result.full_name}>{magicTrimText(listapp_users_result.full_name, 70)}</span></td>
                    <td scope="col"><span title={listapp_users_result.phone_number}>{magicTrimText(listapp_users_result.phone_number, 70)}</span></td>
                    <td scope="col"><span title={listapp_users_result.alternative_phone_number}>{magicTrimText(listapp_users_result.alternative_phone_number, 70)}</span></td>
                    <td scope="col"><span title={listapp_users_result.email_address}>{magicTrimText(listapp_users_result.email_address, 70)}</span></td>
                    
                  </tr>
                  
                  
                </Fragment>)
                
              })
              
            ) : (
              
              <tr><td colSpan="8" className="text-muted">
                
                
                <div className="col-md-12 text-center mt-4">
                  <h6 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-search"></i> Sorry, no app users records found</h6>
                  
                  <AddNewButton src="AppUsersList"  link={customProfilePath} label="New App Users" icon="plus-circle" />
                  <div className="col-md-12 pt-5 " id=""></div>
                </div>
              </td></tr>
              
            )}
            
            <tr className="bg-light">
              <th></th>
              <th></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              
            </tr>
          </tbody>
          
        </table>
      </div>
      <MosyPaginationUi
      src="AppUsersList"
      tblName="app_users"
      totalPages={stateItem.appUsersListPageCount}
      stateItemSetters={stateItemSetters}
      />
    </div>
    
    
  </form>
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
  </div>
);

}

