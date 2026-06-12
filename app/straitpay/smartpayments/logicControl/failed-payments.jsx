/**
 * Final FILE: failed-payments.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: failed-payments.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterFailedPayments
// ════════════════════════════════════════════════════════════════
export function filterFailedPayments({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterFailedPayments");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
