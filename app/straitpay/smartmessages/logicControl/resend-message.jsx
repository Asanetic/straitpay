/**
 * Final FILE: resend-message.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: resend-message.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySendSmartMessage } from "../../UiControl/MosySmartComms";

// ════════════════════════════════════════════════════════════════
// FUNCTION: resendMessage
// ════════════════════════════════════════════════════════════════
export function resendMessage({profileDataNode = {}, uiOptions = {}} = {})
{

	MosySendSmartMessage({profileDataNode : profileDataNode, uiOptions : uiOptions})

}
