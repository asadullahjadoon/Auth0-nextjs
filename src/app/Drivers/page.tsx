"use client";

import { useState } from "react";
import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";
import Image from "next/image";

interface Driver {
  id: number;
  name: string;
  phone: string;
  email: string;
  rating: number;
  status: string;
  photo: string;
  flag: string;
  country: string;
}

export default function DriversPage() {
  const [drivers] = useState<Driver[]>([
    {
      id: 1,
      name: "Ahmed Hassan",
      phone: "+92-300-1234567",
      email: "ahmed.hassan@mail.com",
      rating: 4.8,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%234F46E5'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 2,
      name: "Fatima Khan",
      phone: "+92-321-9876543",
      email: "fatima.khan@mail.com",
      rating: 4.9,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23EC4899'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 3,
      name: "Hassan Malik",
      phone: "+92-333-5555555",
      email: "hassan.malik@mail.com",
      rating: 4.7,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23F59E0B'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 4,
      name: "Aisha Siddiqui",
      phone: "+92-345-7777777",
      email: "aisha.siddiqui@mail.com",
      rating: 4.6,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2306B6D4'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 5,
      name: "Mohammad Saeed",
      phone: "+92-313-4444444",
      email: "mohammad.saeed@mail.com",
      rating: 4.5,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2310B981'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 6,
      name: "Zainab Ahmed",
      phone: "+92-322-8888888",
      email: "zainab.ahmed@mail.com",
      rating: 4.9,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%238B5CF6'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 7,
      name: "Ali Raza",
      phone: "+92-301-2222222",
      email: "ali.raza@mail.com",
      rating: 4.8,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23EF4444'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 8,
      name: "Rana Hassan",
      phone: "+92-334-6666666",
      email: "rana.hassan@mail.com",
      rating: 4.7,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23F97316'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 9,
      name: "Sara Khan",
      phone: "+92-305-3333333",
      email: "sara.khan@mail.com",
      rating: 4.6,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2314B8A6'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
    {
      id: 10,
      name: "Imran Ali",
      phone: "+92-320-9999999",
      email: "imran.ali@mail.com",
      rating: 4.8,
      status: "Active",
      photo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%236366F1'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E",
      flag: "🇵🇰",
      country: "Pakistan",
    },
  ]);

  const [showFilters, setShowFilters] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const filteredDrivers = ratingFilter 
    ? drivers.filter(driver => driver.rating >= ratingFilter)
    : drivers;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}>
              ★
            </span>
          ))}
        </div>
        <span className="text-sm text-gray-600 ml-1">{rating}</span>
      </div>
    );
  };

  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>

      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        <div className="w-full p-6">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Drivers</h1>
              <p className="text-gray-600 mt-1">Manage and view all active drivers</p>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition font-medium text-gray-700"
              >
                🔽 Filters
              </button>
              {showFilters && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                  <div className="p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-3">Filter by Rating</p>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setRatingFilter(null);
                          setShowFilters(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded ${!ratingFilter ? 'bg-blue-100 text-blue-900 font-medium' : 'hover:bg-gray-100'}`}
                      >
                        All Drivers
                      </button>
                      <button
                        onClick={() => {
                          setRatingFilter(4.8);
                          setShowFilters(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded ${ratingFilter === 4.8 ? 'bg-yellow-100 text-yellow-900 font-medium' : 'hover:bg-gray-100'}`}
                      >
                        4.8★ & Above
                      </button>
                      <button
                        onClick={() => {
                          setRatingFilter(4.7);
                          setShowFilters(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded ${ratingFilter === 4.7 ? 'bg-yellow-100 text-yellow-900 font-medium' : 'hover:bg-gray-100'}`}
                      >
                        4.7★ & Above
                      </button>
                      <button
                        onClick={() => {
                          setRatingFilter(4.6);
                          setShowFilters(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded ${ratingFilter === 4.6 ? 'bg-yellow-100 text-yellow-900 font-medium' : 'hover:bg-gray-100'}`}
                      >
                        4.6★ & Above
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <button className="ml-3 px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition duration-300">
            + ADD NEW DRIVER
          </button>

          <div className="space-y-4">
            {filteredDrivers.map((driver) => (
              <div
                key={driver.id}
                className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition duration-300 flex items-center justify-between"
              >
                {/* Left Side - Profile Info */}
                <div className="flex items-center gap-5 flex-1">
                  {/* Circular Profile Photo */}
                  <div className="flex-shrink-0">
                    <Image
                      src={driver.photo}
                      alt={driver.name}
                      width={80}
                      height={80}
                      className="rounded-full border-4 border-gray-100"
                      unoptimized
                    />
                  </div>

                  {/* Driver Details */}
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{driver.name}</h2>

                    {/* Phone with Flag */}
                    <div className="flex items-center gap-2 mt-2 text-gray-700">
                      <span className="text-lg">{driver.flag}</span>
                      <span className="text-sm">{driver.phone}</span>
                      <span className="text-xs text-gray-500">({driver.country})</span>
                    </div>

                    {/* Email */}
                    <p className="text-sm text-gray-600 mt-1">{driver.email}</p>

                    {/* Star Rating */}
                    <div className="mt-3">{renderStars(driver.rating)}</div>
                  </div>
                </div>

                {/* Right Side - Status Badge */}
                <div className="flex-shrink-0 ml-6">
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {driver.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
