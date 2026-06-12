/**
 * Final FILE: pending-transactions.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: pending-transactions.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterPendingTransactions
// ════════════════════════════════════════════════════════════════
export function filterPendingTransactions({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterPendingTransactions");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
