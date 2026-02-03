"use client";
import Image from "next/image";
import { useUser } from "@auth0/nextjs-auth0/client";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "@/app/Siderbar/page"
import Data from "@/app/Data/page"
import Chart from "@/app/Chart/page"

// login ke baad dashboard.tsx ya page.tsx



export default function Dashboard() {

   const { user, isLoading } = useUser();
   const router = useRouter();
   const [demoUser, setDemoUser] = useState<{email: string; name: string; picture: string} | null>(null);

   useEffect(() => {
     // Check if user came from demo login
     const loginEmail = localStorage.getItem("loginEmail");
     if (loginEmail) {
       setDemoUser({
         email: loginEmail,
         name: "Demo User",
         picture: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2363b3ed'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E`
       });
     } else if (!user && !isLoading) {
       // No Auth0 user and no demo login, redirect to login
       router.push("/Login");
     }
   }, [user, isLoading, router]);

    if (isLoading) {
    return (
      <div className="loading-state">
        <div className="loading-text">Loading user profile...</div>
      </div>
    );
  }

  const displayUser = user || demoUser;
  
  if (!displayUser) {
    return null;
  }
  return (

  <div className="main flex h-screen">
  <Auth0Provider>
           
          <Sidebar />
          </Auth0Provider>

   <div className="dashboard w-4/5 bg-gray-100 text-white-800 overflow-y-auto">
   <div className="flex  justify-between items-center ">

   <div className="Dashboard"><h1 className="font-bold text-2xl mx-4">Dashboard</h1></div>
   <div className="Dashboard flex ">
    <div className=""> 
          <div className="profile-card action-card">
          <Image
            src={displayUser.picture || `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2363b3ed'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E`}
            alt={displayUser.name || 'User profile'}
            width={100}
            height={100}
            className="profile-picture mx-2 my-2 rounded-full"
            unoptimized
          />
      
    </div>


    </div>
    <div className=" mx-2 my-6">
        <h2 className="profile-name text-sm font-bold">{displayUser.name}</h2>
      <p className="profile-email text-sm font bold">{displayUser.email}</p>
      <p></p>
    </div>
   </div>



   
   </div>
   <div className="">
    <Auth0Provider>
      <Data userEmail={displayUser.email} />
    </Auth0Provider>
   </div>

   <div className="grid grid-cols-2 gap-6 p-6">
     <div className="">
       <Auth0Provider>
         <Chart userEmail={displayUser.email} />
       </Auth0Provider>
     </div>
   </div>


   </div>
   </div>

 
  );
}



 