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
import { loadTransactionsListData, popDeleteDialog, InteprateTransactionsEvent  } from '../dataControl/TransactionsRequestHandler';

//state management
import { useTransactionsState } from '../dataControl/TransactionsStateManager';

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
// Imports from pending-transactions.jsx
import {
  filterPendingTransactions
} from '../logicControl/pending-transactions';

// Imports from completed-transactions.jsx
import {
  filterCompletedTransactions
} from '../logicControl/completed-transactions';

// Imports from failed-transactions.jsx
import {
  filterFailedTransactions
} from '../logicControl/failed-transactions';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

// Imports from wallets-automapper.jsx
import {
  viewWallets
} from '../../wallets/logicControl/wallets-automapper';



//export list



///component access control key
export const MOSY_ACCESS_KEY = "VIEW_TRANSACTIONS";

//live data list component

export default function TransactionsList({ dataIn = {}, dataOut = {} }) {
  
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
  
  //manage Transactions states
  const [stateItem, stateItemSetters] = useTransactionsState(settersOverrides);
  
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
      ...MosySecureFilterEngine("transactions"),
      
    }
    
    
    loadTransactionsListData(customFilter, stateItemSetters);
    
  }, [localEventSignature]);
  
  
  
  function moduleFilterManager(action = "")
  {
    
    
    if(action === "search"){
      
      //reset pagination
      mosyUpdateUrlParam(
        "qtransactions_page",
        "1"
      );
      
      //set url params
      mosyFilterUrl({tableName:"transactions", keyword:stateItem.transactionsQuerySearchStr, reload:false})
      
      // clear input
      document.getElementById(
        "txt_transactions"
      ).value = "";
      
    }
    
    if(action === "refresh")
    {
      //empty Search String
      stateItemSetters.setTransactionsQuerySearchStr("");
      
      //reset pagination
      mosyUpdateUrlParam(
        "qtransactions_page",
        "1"
      );
      
      
      //delete search param var
      deleteUrlParam("qtransactions")
      deleteUrlParam("transactions_mosyfilter")
      
      // clear input
      document.getElementById(
        "txt_transactions"
      ).value = "";
      
      //refresh list
      loadTransactionsListData(customQueryStr, stateItemSetters);
      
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
      <form method="post" onSubmit={()=>{mosyFilterUrl({tableName:"transactions", keyword:stateItem.transactionsQuerySearchStr})}} encType="multipart/form-data">
      
      {showDataControlSections && (<div className="row justify-content-end col-md-12 text-right pt-3 pb-3 data_list_section ml-0 mr-0 mb-3 border-bottom pr-0 pl-0" id="">
        <div className="col-md-6 p-0 text-left pt-3 hive_list_title">
          <h6 className="text-muted"><b> Transactions </b></h6>
        </div>
        <div className="col-md-6 p-0 text-right hive_list_search_tray">
          <input type="text" id="txt_transactions" name="txt_transactions" className="custom-search-input form-control" placeholder="Search in Transactions "
          onChange={(e) => stateItemSetters.setTransactionsQuerySearchStr(e.target.value)}
          />
          <button className="custom-search-botton" id="qtransactions_btn" name="qtransactions_btn" type="button" onClick={() => moduleFilterManager("search")}><i className="fa fa-search mr-1"></i> Go </button>
        </div>
        <div className="col-md-12 pt-5 p-0 hive_list_search_divider" id=""></div>
        <div className="row justify-content-end m-0 p-0 col-md-12 hive_list_action_btn_tray" id="">
          <div className="col-md-5 d-none p-0 text-left hive_list_nav_left_ribbon" id="">
          </div>
          <div className="col-md-12 p-0 hive_list_nav_right_ribbon" id="">
            {/*--<navgation_buttons/>--*/}
            
            <MosyActionButton
            source="TransactionsProfile"
            action="transactions_DataMapQCol_filterPendingTransactions_btn"
            label="Pending Transactions"
            icon="clock"
            
            onClick={()=>{
              
              filterPendingTransactions({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "transaction_status",
                
                colVal: "Pending",
                
                tableName: "transactions",
                
              })
              
            }}
            />
            <MosyActionButton
            source="TransactionsProfile"
            action="transactions_DataMapQCol_filterCompletedTransactions_btn"
            label="Completed Transactions"
            icon="check-circle"
            
            onClick={()=>{
              
              filterCompletedTransactions({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "transaction_status",
                
                colVal: "Completed",
                
                tableName: "transactions",
                
              })
              
            }}
            />
            <MosyActionButton
            source="TransactionsProfile"
            action="transactions_DataMapQCol_filterFailedTransactions_btn"
            label="Failed Transactions"
            icon="x-circle"
            
            onClick={()=>{
              
              filterFailedTransactions({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "transaction_status",
                
                colVal: "Failed",
                
                tableName: "transactions",
                
              })
              
            }}
            />
            
            
            <AddNewButton src="TransactionsList" link={customProfilePath} label="New Transactions" icon="plus-circle" />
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
      
      
      <div className="text-left m-0 p-0 col-md-12">
        <div className="ml-2 cpointer badge btn_neo p-2 rounded badge-primary mb-3 tbl_print_btn"
        onClick={() => {mosyPrintToPdf({elemId : "transactions_print_card", defaultTitle:"Transactions"})}}
        >
        <i className="fa fa-print "></i> Print List
      </div>
      <div className="cpointer p-2 ml-2 badge rounded border border_set badge-whte mb-3 tbl_print_to_excel_btn"
      
      onClick={() => exportTableToExcel("transactions_data_table", "Transactions.xlsx")}
      >
      <i className="fa fa-arrow-right "></i> Export to excel
    </div>
  </div>
  <div className="col-md-12 m-0 p-0" id="transactions_print_card">
    <table className="table table-hover  text-left printTarget" id="transactions_data_table">
      <thead className="text-uppercase">
        <tr>
          <th scope="col">#</th>
          
          <th scope="col"><b>Transaction Number</b></th>
          <th scope="col"><b>Full Name</b></th>
          <th scope="col"><b>Transaction Type</b></th>
          <th scope="col"><b>Source Wallet Id</b></th>
          <th scope="col"><b>Wallet Number</b></th>
          <th scope="col"><b>Source Currency</b></th>
          <th scope="col"><b>Destination Currency</b></th>
          
        </tr>
        
      </thead>
      <tbody>
        {stateItem.transactionsLoading ? (
          <tr>
            <th scope="col">#</th>
            <td colSpan="8" className="text-muted">
              <h5 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-spinner fa-spin"></i> Loading Transactions ...</h5>
            </td>
          </tr>
        ) : stateItem.transactionsListData?.length > 0 ? (
          stateItem.transactionsListData.map((listtransactions_result, index) => {
            
            
            
            return(
              <Fragment key={`_row_${listtransactions_result.primkey}`}>
                <tr key={listtransactions_result.primkey}>
                  <td>
                    <div className="table_cell_dropdown">
                      <div className="table_cell_dropbtn">
                        
                        <b>{listtransactions_result.row_count}</b></div>
                        <div className="table_cell_dropdown-content">
                          <MosySmartDropdownActions
                          tblName="transactions"
                          setters={{
                            
                            childStateSetters: stateItemSetters,
                            parentStateSetters: parentStateSetters
                            
                          }}
                          
                          attributes={`${listtransactions_result.primkey}:${customProfilePath}:false`}
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          
                          />
                          
                          <MosyGridRowOptions
                          src="TransactionsList"
                          action="_user_profile"
                          label=" User Profile"
                          icon="list "
                          dataIn={() => viewAppUsers({childCol:`recordId`,parentColVal:listtransactions_result.user_id,parentName:listtransactions_result.transaction_number})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="TransactionsList"
                          action="_destination_wallet"
                          label=" Destination Wallet"
                          icon="list "
                          dataIn={() => viewWallets({childCol:`recordId`,parentColVal:listtransactions_result.destination_wallet_id,parentName:listtransactions_result.transaction_number})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                        </div>
                      </div>
                    </td>
                    
                    <td scope="col"><span title={listtransactions_result.transaction_number}>{magicTrimText(listtransactions_result.transaction_number, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.user_id}>{magicTrimText(listtransactions_result._app_users_full_name_user_id, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.transaction_type}>{magicTrimText(listtransactions_result.transaction_type, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.source_wallet_id}>{magicTrimText(listtransactions_result.source_wallet_id, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.destination_wallet_id}>{magicTrimText(listtransactions_result._wallets_wallet_number_destination_wallet_id, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.source_currency}>{magicTrimText(listtransactions_result.source_currency, 70)}</span></td>
                    <td scope="col"><span title={listtransactions_result.destination_currency}>{magicTrimText(listtransactions_result.destination_currency, 70)}</span></td>
                    
                  </tr>
                  
                  
                </Fragment>)
                
              })
              
            ) : (
              
              <tr><td colSpan="8" className="text-muted">
                
                
                <div className="col-md-12 text-center mt-4">
                  <h6 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-search"></i> Sorry, no transactions records found</h6>
                  
                  <AddNewButton src="TransactionsList"  link={customProfilePath} label="New Transactions" icon="plus-circle" />
                  <div className="col-md-12 pt-5 " id=""></div>
                </div>
              </td></tr>
              
            )}
            
            <tr className="bg-light">
              <th></th>
              
              <th scope="col"><b></b></th>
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
      src="TransactionsList"
      tblName="transactions"
      totalPages={stateItem.transactionsListPageCount}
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

