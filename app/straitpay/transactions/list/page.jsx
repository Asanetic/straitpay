import { Suspense } from 'react';

import TransactionsList from '../uiControl/TransactionsList';

import { InteprateTransactionsEvent } from '../dataControl/TransactionsRequestHandler';
    
import { hiveRoutes } from '../../../appConfigs/hiveRoutes';

export async function generateMetadata({ searchParams }) {
  const mosyTitle = "Transactions "//searchParams?.mosyTitle || "Transactions";

  return {
    title: mosyTitle ? decodeURIComponent(mosyTitle) : `Transactions`,
    description: 'straitpay Transactions',
    
    icons: {
      icon: `${hiveRoutes.hiveBaseRoute}/logo.png`
    },    
  };
}

export default function TransactionsMainListPage() {

return (
        <>
         <div className="main-wrapper">
           <div className="page-wrapper">
              <div className="content container-fluid p-0 m-0 ">
               <Suspense fallback={<div className="col-md-12 p-5 text-center h3">Loading...</div>}>
               
                    <TransactionsList  
                    
                     dataIn={{ parentUseEffectKey: "loadTransactionsList" }}
                       
                     dataOut={{
                       setChildDataOut: InteprateTransactionsEvent
                     }}
                    />
                    
                  </Suspense>                 
              </div>
            </div>
          </div>
        </>
      );
    }