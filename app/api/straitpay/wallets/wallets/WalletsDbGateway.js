
import { mosySqlDelete  , mosySqlInsert , mosySqlUpdate } from "../../../apiUtils/dataControl/dataUtils";

//insert wallets 
export async function AddWallets(newId, mutatedDataArray, body, authData)
{

  const result = await mosySqlInsert("wallets", mutatedDataArray, body);
   
  return result;
}


//update wallets 
export async function UpdateWallets(newId, mutatedDataArray, body, authData, whereStr)
{

  const result = await mosySqlUpdate("wallets", mutatedDataArray, body, whereStr);
  
  return result;
}


//delete wallets 
export async function DeleteWallets(tokenId, whereStr)
{  
  const result = await mosySqlDelete("wallets", whereStr);

  return result;
}

