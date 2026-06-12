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
import { loadWalletsListData, popDeleteDialog, InteprateWalletsEvent  } from '../dataControl/WalletsRequestHandler';

//state management
import { useWalletsState } from '../dataControl/WalletsStateManager';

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
// Imports from active-wallets.jsx
import {
  filterActiveWallets
} from '../logicControl/active-wallets';

// Imports from frozen-wallets.jsx
import {
  filterFrozenWallets
} from '../logicControl/frozen-wallets';

// Imports from app_users-automapper.jsx
import {
  viewAppUsers
} from '../../appusers/logicControl/app_users-automapper';

// Imports from transactions-automapper.jsx
import {
  viewTransactions
} from '../../transactions/logicControl/transactions-automapper';



//export list



///component access control key
export const MOSY_ACCESS_KEY = "VIEW_WALLETS";

//live data list component

export default function WalletsList({ dataIn = {}, dataOut = {} }) {
  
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
  
  //manage Wallets states
  const [stateItem, stateItemSetters] = useWalletsState(settersOverrides);
  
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
      ...MosySecureFilterEngine("wallets"),
      
    }
    
    
    loadWalletsListData(customFilter, stateItemSetters);
    
  }, [localEventSignature]);
  
  
  // Compute wallet_balance totals
  const sumwallets_wallet_balance = stateItem.walletsListData?.reduce(
    (sum, row) => sum + Number(row.wallet_balance || 0),
    0
  );
  
  
  function moduleFilterManager(action = "")
  {
    
    
    if(action === "search"){
      
      //reset pagination
      mosyUpdateUrlParam(
        "qwallets_page",
        "1"
      );
      
      //set url params
      mosyFilterUrl({tableName:"wallets", keyword:stateItem.walletsQuerySearchStr, reload:false})
      
      // clear input
      document.getElementById(
        "txt_wallets"
      ).value = "";
      
    }
    
    if(action === "refresh")
    {
      //empty Search String
      stateItemSetters.setWalletsQuerySearchStr("");
      
      //reset pagination
      mosyUpdateUrlParam(
        "qwallets_page",
        "1"
      );
      
      
      //delete search param var
      deleteUrlParam("qwallets")
      deleteUrlParam("wallets_mosyfilter")
      
      // clear input
      document.getElementById(
        "txt_wallets"
      ).value = "";
      
      //refresh list
      loadWalletsListData(customQueryStr, stateItemSetters);
      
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
      <form method="post" onSubmit={()=>{mosyFilterUrl({tableName:"wallets", keyword:stateItem.walletsQuerySearchStr})}} encType="multipart/form-data">
      
      {showDataControlSections && (<div className="row justify-content-end col-md-12 text-right pt-3 pb-3 data_list_section ml-0 mr-0 mb-3 border-bottom pr-0 pl-0" id="">
        <div className="col-md-6 p-0 text-left pt-3 hive_list_title">
          <h6 className="text-muted"><b> Wallets </b></h6>
        </div>
        <div className="col-md-6 p-0 text-right hive_list_search_tray">
          <input type="text" id="txt_wallets" name="txt_wallets" className="custom-search-input form-control" placeholder="Search in Wallets "
          onChange={(e) => stateItemSetters.setWalletsQuerySearchStr(e.target.value)}
          />
          <button className="custom-search-botton" id="qwallets_btn" name="qwallets_btn" type="button" onClick={() => moduleFilterManager("search")}><i className="fa fa-search mr-1"></i> Go </button>
        </div>
        <div className="col-md-12 pt-5 p-0 hive_list_search_divider" id=""></div>
        <div className="row justify-content-end m-0 p-0 col-md-12 hive_list_action_btn_tray" id="">
          <div className="col-md-5 d-none p-0 text-left hive_list_nav_left_ribbon" id="">
          </div>
          <div className="col-md-12 p-0 hive_list_nav_right_ribbon" id="">
            {/*--<navgation_buttons/>--*/}
            
            <MosyActionButton
            source="WalletsProfile"
            action="wallets_DataMapQCol_filterActiveWallets_btn"
            label="Active Wallets"
            icon="wallet"
            
            onClick={()=>{
              
              filterActiveWallets({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "wallet_status",
                
                colVal: "Active",
                
                tableName: "wallets",
                
              })
              
            }}
            />
            <MosyActionButton
            source="WalletsProfile"
            action="wallets_DataMapQCol_filterFrozenWallets_btn"
            label="Frozen Wallets"
            icon="lock"
            
            onClick={()=>{
              
              filterFrozenWallets({
                
                customQueryStr : customQueryStr,
                
                stateItemSetters: stateItemSetters,
                
                colName: "wallet_status",
                
                colVal: "Frozen",
                
                tableName: "wallets",
                
              })
              
            }}
            />
            
            
            <AddNewButton src="WalletsList" link={customProfilePath} label="New Wallets" icon="plus-circle" />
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
        onClick={() => {mosyPrintToPdf({elemId : "wallets_print_card", defaultTitle:"Wallets"})}}
        >
        <i className="fa fa-print "></i> Print List
      </div>
      <div className="cpointer p-2 ml-2 badge rounded border border_set badge-whte mb-3 tbl_print_to_excel_btn"
      
      onClick={() => exportTableToExcel("wallets_data_table", "Wallets.xlsx")}
      >
      <i className="fa fa-arrow-right "></i> Export to excel
    </div>
  </div>
  <div className="col-md-12 m-0 p-0" id="wallets_print_card">
    <table className="table table-hover  text-left printTarget" id="wallets_data_table">
      <thead className="text-uppercase">
        <tr>
          <th scope="col">#</th>
          
          <th scope="col"><b>Full Name</b></th>
          <th scope="col"><b>Wallet Number</b></th>
          <th scope="col"><b>Currency Code</b></th>
          <th scope="col"><b>Wallet Balance</b></th>
          <th scope="col"><b>Wallet Status</b></th>
          <th scope="col"><b>Created On</b></th>
          <th scope="col"><b>Updated On</b></th>
          
        </tr>
        
      </thead>
      <tbody>
        {stateItem.walletsLoading ? (
          <tr>
            <th scope="col">#</th>
            <td colSpan="8" className="text-muted">
              <h5 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-spinner fa-spin"></i> Loading Wallets ...</h5>
            </td>
          </tr>
        ) : stateItem.walletsListData?.length > 0 ? (
          stateItem.walletsListData.map((listwallets_result, index) => {
            
            
            
            return(
              <Fragment key={`_row_${listwallets_result.primkey}`}>
                <tr key={listwallets_result.primkey}>
                  <td>
                    <div className="table_cell_dropdown">
                      <div className="table_cell_dropbtn">
                        
                        <b>{listwallets_result.row_count}</b></div>
                        <div className="table_cell_dropdown-content">
                          <MosySmartDropdownActions
                          tblName="wallets"
                          setters={{
                            
                            childStateSetters: stateItemSetters,
                            parentStateSetters: parentStateSetters
                            
                          }}
                          
                          attributes={`${listwallets_result.primkey}:${customProfilePath}:false`}
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          
                          />
                          
                          <MosyGridRowOptions
                          src="WalletsList"
                          action="_user_profile"
                          label=" User Profile"
                          icon="list "
                          dataIn={() => viewAppUsers({childCol:`recordId`,parentColVal:listwallets_result.user_id,parentName:listwallets_result.wallet_number})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                          <MosyGridRowOptions
                          src="WalletsList"
                          action="_incoming_transactions"
                          label=" Incoming Transactions"
                          icon="list "
                          dataIn={() => viewTransactions({childCol:`destinationWalletId`,parentColVal:listwallets_result.record_id,parentName:listwallets_result.wallet_number})}   // only runs on click now
                          callBack={(incomingRequest) => {setChildDataOut(incomingRequest) }}
                          />
                        </div>
                      </div>
                    </td>
                    
                    <td scope="col"><span title={listwallets_result.user_id}>{magicTrimText(listwallets_result._app_users_full_name_user_id, 70)}</span></td>
                    <td scope="col"><span title={listwallets_result.wallet_number}>{magicTrimText(listwallets_result.wallet_number, 70)}</span></td>
                    <td scope="col"><span title={listwallets_result.currency_code}>{magicTrimText(listwallets_result.currency_code, 70)}</span></td>
                    <td scope="col"><span>{mosyTonum(listwallets_result.wallet_balance)}</span></td>
                    <td scope="col"><span title={listwallets_result.wallet_status}>{magicTrimText(listwallets_result.wallet_status, 70)}</span></td>
                    <td scope="col"><span title={listwallets_result.created_on}>{mosyFormatDateTime(listwallets_result.created_on)}</span></td>
                    <td scope="col"><span title={listwallets_result.updated_on}>{mosyFormatDateTime(listwallets_result.updated_on)}</span></td>
                    
                  </tr>
                  
                  
                </Fragment>)
                
              })
              
            ) : (
              
              <tr><td colSpan="8" className="text-muted">
                
                
                <div className="col-md-12 text-center mt-4">
                  <h6 className="col-md-12 text-center p-3 mb-5 text-muted"><i className="fa fa-search"></i> Sorry, no wallets records found</h6>
                  
                  <AddNewButton src="WalletsList"  link={customProfilePath} label="New Wallets" icon="plus-circle" />
                  <div className="col-md-12 pt-5 " id=""></div>
                </div>
              </td></tr>
              
            )}
            
            <tr className="bg-light">
              <th></th>
              
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b><span>{mosyTonum(sumwallets_wallet_balance)}</span></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              <th scope="col"><b></b></th>
              
            </tr>
          </tbody>
          
        </table>
      </div>
      <MosyPaginationUi
      src="WalletsList"
      tblName="wallets"
      totalPages={stateItem.walletsListPageCount}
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

