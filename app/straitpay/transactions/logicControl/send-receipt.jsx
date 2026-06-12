/**
 * Final FILE: send-receipt.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: send-receipt.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySendSmartMessage } from "../../UiControl/MosySmartComms";

// ════════════════════════════════════════════════════════════════
// FUNCTION: sendTransactionReceipt
// ════════════════════════════════════════════════════════════════
export function sendTransactionReceipt({profileDataNode = {}, uiOptions = {}} = {})
{

	MosySendSmartMessage({profileDataNode : profileDataNode, uiOptions : uiOptions})

}
