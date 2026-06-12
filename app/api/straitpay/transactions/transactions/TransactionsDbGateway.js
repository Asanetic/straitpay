
import { mosySqlDelete  , mosySqlInsert , mosySqlUpdate } from "../../../apiUtils/dataControl/dataUtils";

//insert transactions 
export async function AddTransactions(newId, mutatedDataArray, body, authData)
{

  const result = await mosySqlInsert("transactions", mutatedDataArray, body);
   
  return result;
}


//update transactions 
export async function UpdateTransactions(newId, mutatedDataArray, body, authData, whereStr)
{

  const result = await mosySqlUpdate("transactions", mutatedDataArray, body, whereStr);
  
  return result;
}


//delete transactions 
export async function DeleteTransactions(tokenId, whereStr)
{  
  const result = await mosySqlDelete("transactions", whereStr);

  return result;
}

