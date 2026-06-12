import { Suspense } from 'react';

import AppUsersList from '../uiControl/AppUsersList';

import { InteprateAppUsersEvent } from '../dataControl/AppUsersRequestHandler';
    
import { hiveRoutes } from '../../../appConfigs/hiveRoutes';

export async function generateMetadata({ searchParams }) {
  const mosyTitle = "App Users "//searchParams?.mosyTitle || "App Users";

  return {
    title: mosyTitle ? decodeURIComponent(mosyTitle) : `App Users`,
    description: 'straitpay App Users',
    
    icons: {
      icon: `${hiveRoutes.hiveBaseRoute}/logo.png`
    },    
  };
}

export default function AppUsersMainListPage() {

return (
        <>
         <div className="main-wrapper">
           <div className="page-wrapper">
              <div className="content container-fluid p-0 m-0 ">
               <Suspense fallback={<div className="col-md-12 p-5 text-center h3">Loading...</div>}>
               
                    <AppUsersList  
                    
                     dataIn={{ parentUseEffectKey: "loadAppUsersList" }}
                       
                     dataOut={{
                       setChildDataOut: InteprateAppUsersEvent
                     }}
                    />
                    
                  </Suspense>                 
              </div>
            </div>
          </div>
        </>
      );
    }