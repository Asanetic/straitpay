/**
 * Final FILE: failed-transactions.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: failed-transactions.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterFailedTransactions
// ════════════════════════════════════════════════════════════════
export function filterFailedTransactions({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterFailedTransactions");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
