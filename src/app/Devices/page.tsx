"use client";

import { useState } from "react";
import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

interface Device {
  id: number;
  title: string;
  licensePlate: string;
  status: "ACTIVE" | "DEACTIVE";
  colour: string;
  vehicleType: string;
  capacity: string;
  driver: string;
}

export default function DevicesPage() {
  const [devices] = useState<Device[]>([
    {
      id: 1,
      title: "IMPORT190",
      licensePlate: "AA 1278",
      status: "ACTIVE",
      colour: "Black",
      vehicleType: "Truck",
      capacity: "L: 300 M  W: 200 M  H: 300 M",
      driver: "Ahmed Hassan",
    },
    {
      id: 2,
      title: "IMPORT191",
      licensePlate: "AA 1279",
      status: "DEACTIVE",
      colour: "White",
      vehicleType: "Van",
      capacity: "L: 250 M  W: 180 M  H: 250 M",
      driver: "-",
    },
    {
      id: 3,
      title: "IMPORT192",
      licensePlate: "AA 1280",
      status: "ACTIVE",
      colour: "Blue",
      vehicleType: "Truck",
      capacity: "L: 300 M  W: 200 M  H: 300 M",
      driver: "Fatima Khan",
    },
    {
      id: 4,
      title: "IMPORT193",
      licensePlate: "AA 1281",
      status: "ACTIVE",
      colour: "Red",
      vehicleType: "Bus",
      capacity: "L: 350 M  W: 220 M  H: 320 M",
      driver: "Hassan Malik",
    },
    {
      id: 5,
      title: "IMPORT194",
      licensePlate: "AA 1282",
      status: "DEACTIVE",
      colour: "Gray",
      vehicleType: "Truck",
      capacity: "L: 300 M  W: 200 M  H: 300 M",
      driver: "-",
    },
    {
      id: 6,
      title: "IMPORT195",
      licensePlate: "AA 1283",
      status: "ACTIVE",
      colour: "Black",
      vehicleType: "Van",
      capacity: "L: 250 M  W: 180 M  H: 250 M",
      driver: "Aisha Siddiqui",
    },
    {
      id: 7,
      title: "IMPORT196",
      licensePlate: "AA 1284",
      status: "ACTIVE",
      colour: "Yellow",
      vehicleType: "Truck",
      capacity: "L: 300 M  W: 200 M  H: 300 M",
      driver: "Mohammad Saeed",
    },
    {
      id: 8,
      title: "IMPORT197",
      licensePlate: "AA 1285",
      status: "DEACTIVE",
      colour: "Green",
      vehicleType: "Van",
      capacity: "L: 250 M  W: 180 M  H: 250 M",
      driver: "-",
    },
    {
      id: 9,
      title: "IMPORT198",
      licensePlate: "AA 1286",
      status: "ACTIVE",
      colour: "Orange",
      vehicleType: "Truck",
      capacity: "L: 300 M  W: 200 M  H: 300 M",
      driver: "Ali Raza",
    },
  ]);

  const getStatusColor = (status: string) => {
    return status === "ACTIVE" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
  };

  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>

      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        <div className="w-full p-6">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Devices</h1>
              <p className="text-gray-600 mt-1">Manage and monitor all vehicles</p>
            </div>
            <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition duration-300">
              + ADD NEW DRIVER
            </button>
          </div>

          {/* Grid Container */}
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(3, 346px)" }}>
            {devices.map((device) => (
              <div
                key={device.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300"
                style={{ width: "346px", height: "320px" }}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900">{device.title}</h3>
                  <button className="text-gray-400 hover:text-gray-600 text-2xl">⋯</button>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  {/* Row 1: Licence Plate & Status */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold mb-1">LICENCE PLATE</p>
                      <p className="text-sm font-bold text-gray-900">{device.licensePlate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold mb-1">STATUS</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                          device.status
                        )}`}
                      >
                        {device.status}
                      </span>
                    </div>
                  </div>

                  {/* Row 2: Colour & Vehicle Type */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold mb-1">COLOUR</p>
                      <p className="text-sm font-bold text-gray-900">{device.colour}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold mb-1">VEHICLE TYPE</p>
                      <p className="text-sm font-bold text-gray-900">{device.vehicleType}</p>
                    </div>
                  </div>

                  {/* Row 3: Capacity */}
                  <div>
                    <p className="text-xs text-gray-500 font-semibold mb-1">CAPACITY</p>
                    <p className="text-sm font-bold text-gray-900">{device.capacity}</p>
                  </div>

                  {/* Row 4: Driver */}
                  <div>
                    <p className="text-xs text-gray-500 font-semibold mb-1">DRIVER</p>
                    <p className="text-sm font-bold text-gray-900">{device.driver}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
