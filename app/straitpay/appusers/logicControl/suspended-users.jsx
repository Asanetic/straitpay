/**
 * Final FILE: suspended-users.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: suspended-users.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySmartColumnFilter } from "../../UiControl/smartFilterUiControl";

// ════════════════════════════════════════════════════════════════
// FUNCTION: filterSuspendedUsers
// ════════════════════════════════════════════════════════════════
export function filterSuspendedUsers({customQueryStr, stateItemSetters, colName, colVal, tableName}) 
{
    //alert("filterSuspendedUsers");

    MosySmartColumnFilter({customQueryStr:customQueryStr, stateItemSetters:stateItemSetters, colName:colName, colVal:colVal, tableName:tableName});

}
