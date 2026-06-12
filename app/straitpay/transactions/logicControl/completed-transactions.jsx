/**
 * Final FILE: completed-transactions.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: completed-transactions.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterCompletedTransactions
// ════════════════════════════════════════════════════════════════
export function filterCompletedTransactions({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterCompletedTransactions");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
