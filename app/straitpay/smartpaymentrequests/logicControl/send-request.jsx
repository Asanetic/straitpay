/**
 * Final FILE: send-request.jsx
 * Auto Generated Frontend Functions
 */

import { MosyCard , closeMosyCard} from '../../../components/MosyCard';

/**
 * FILE: send-request.jsx
 * AUTO GENERATED FRONTEND FUNCTION
 */

import { MosyCreatePayRequest } from "../../UiControl/MosyGeneratePaymentRequest";

// ════════════════════════════════════════════════════════════════
// FUNCTION: sendPaymentRequest
// ════════════════════════════════════════════════════════════════
export function sendPaymentRequest({requestData, title})
{

	MosyCreatePayRequest({requestData:requestData, title:title})

}
