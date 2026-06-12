/**
 * Final FILE: active-wallets.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: active-wallets.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterActiveWallets
// ════════════════════════════════════════════════════════════════
export function filterActiveWallets({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterActiveWallets");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
