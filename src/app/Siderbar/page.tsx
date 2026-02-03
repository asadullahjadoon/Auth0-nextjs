"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function page() {
  const [activeLink, setActiveLink] = useState("/Dashboard");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentPath = window.location.pathname;
      setActiveLink(currentPath);
    }
  }, []);

  const handleLinkClick = (path: string) => {
    setActiveLink(path);
  };
  const imgFilter = (path: string) => ({
    filter: activeLink === path ? "brightness(0) invert(1)" : "none",
  });
  return (
    
  
   <div className="flex flex-col w-1/5 h-screen shadow-lg bg-[#FFFFFF] overflow-y-auto">
   <div className="siderbar main flex-1">
   <div className="image mx-4 my-4">
       <Image src="/logo-sidebar.png" alt="Logo" width={180} height={100} className="" />
   </div>

<div className="">
  <a href="/Dashboard" onClick={() => handleLinkClick("/Dashboard")} className={`flex justify-start px-4 py-4 w-64 h-14 mx-4 my-6 rounded-xl transition ${
    activeLink === "/Dashboard" ? "bg-[#191C52]" : ""
  }`}>
    <div className="logo"> <Image src="/dashboard-1.png" alt="Logo" width={20} height={20} className="" style={imgFilter("/Dashboard")} /></div>
    <div className={`text-sm mx-4 ${activeLink === "/Dashboard" ? "text-white" : ""}`}>Dashboard</div>
  </a>
</div>

<div className="order flex mx-4 my-4 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Orders" onClick={() => handleLinkClick("/Orders")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Orders" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/order-logo.png" alt="Logo" width={20} height={20} className="" style={imgFilter("/Orders")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Orders" ? "text-white" : ""}`}>Order</div>
  </a>
</div>


<div className="company flex mx-4 my-8 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Company" onClick={() => handleLinkClick("/Company")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Company" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/company-logo.png" alt="Logo" width={22} height={22} className="" style={imgFilter("/Company")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Company" ? "text-white" : ""}`}>Company</div>
  </a>
</div>



<div className="company flex mx-4 my-8 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Drivers" onClick={() => handleLinkClick("/Drivers")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Drivers" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/delivery-man.png" alt="Logo" width={22} height={22} className="" style={imgFilter("/Drivers")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Drivers" ? "text-white" : ""}`}>Drivers</div>
  </a>
</div>



<div className="company flex mx-4 my-8 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Devices" onClick={() => handleLinkClick("/Devices")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Devices" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/device.png" alt="Logo" width={22} height={22} className="" style={imgFilter("/Devices")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Devices" ? "text-white" : ""}`}>Devices</div>
  </a>
</div>



<div className="company flex mx-4 my-8 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Accounts" onClick={() => handleLinkClick("/Accounts")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Accounts" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/accounts.png" alt="Logo" width={22} height={22} className="" style={imgFilter("/Accounts")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Accounts" ? "text-white" : ""}`}>Accounts/Transaction</div>
  </a>
</div>



<div className="company flex mx-4 my-8 cursor-pointer hover:bg-gray-100 p-2 rounded transition">
  <a href="/Settings" onClick={() => handleLinkClick("/Settings")} className={`flex items-center w-full px-2 py-2 rounded transition ${
    activeLink === "/Settings" ? "bg-[#191C52] text-white" : ""
  }`}>
    <div className=" ml-4"><Image src="/setting-logo.png" alt="Logo" width={22} height={22} className="" style={imgFilter("/Settings")} /></div>
    <div className={`mx-4 font-light text-md ${activeLink === "/Settings" ? "text-white" : ""}`}>Settings</div>
  </a>
</div>

</div>
<div className="logout flex mx-4 my-8 cursor-pointer border-t pt-8 mt-auto">
  <a href="/auth/logout" className="flex items-center">
  <Image src="/logout-logo.png" alt="Logo" width={22} height={22} className="" />
  <h1 className="text-bold font-sm mx-4">Logout</h1>
  </a>
</div>

   </div>

   


    
   
   
   
   

   
  
  );
}



 