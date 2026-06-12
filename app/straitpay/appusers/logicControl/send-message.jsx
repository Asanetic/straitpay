/**
 * Final FILE: send-message.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: send-message.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosySendSmartMessage } from "../../UiControl/MosySmartComms";

// ════════════════════════════════════════════════════════════════
// FUNCTION: sendUserMessage
// ════════════════════════════════════════════════════════════════
export function sendUserMessage({profileDataNode = {}, uiOptions = {}} = {})
{

	MosySendSmartMessage({profileDataNode : profileDataNode, uiOptions : uiOptions})

}
