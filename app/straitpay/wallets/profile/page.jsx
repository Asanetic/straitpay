import { Suspense } from 'react';

import WalletsProfile from '../uiControl/WalletsProfile';

import { InteprateWalletsEvent } from '../dataControl/WalletsRequestHandler';

import { hiveRoutes } from '../../../appConfigs/hiveRoutes';

export async function generateMetadata({ searchParams }) {
  const mosyTitle = "Wallets "//searchParams?.mosyTitle || "Wallets";

  return {
    title: mosyTitle ? decodeURIComponent(mosyTitle) : `Wallets`,
    description: 'straitpay Wallets',
    
    icons: {
      icon: `${hiveRoutes.hiveBaseRoute}/logo.png`
    },    
  };
}    
                      

export default function WalletsMainProfilePage() {

   return (
     <>
       <div className="main-wrapper">
          <div className="page-wrapper">
             <div className="content container-fluid p-0 m-0 ">
               <Suspense fallback={<div className="col-md-12 p-5 text-center h3">Loading...</div>}>
                 <WalletsProfile 
                    dataIn={{ parentUseEffectKey: "initWalletsProfile" }} 
                                           
                    dataOut={{
                       setChildDataOut: InteprateWalletsEvent
                    }}   
                    
                 />
               </Suspense>
             </div>
           </div>
         </div>
       </>
     );
}