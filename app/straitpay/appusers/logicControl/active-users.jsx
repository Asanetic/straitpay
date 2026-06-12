/**
 * Final FILE: active-users.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: active-users.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterActiveUsers
// ════════════════════════════════════════════════════════════════
export function filterActiveUsers({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterActiveUsers");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
