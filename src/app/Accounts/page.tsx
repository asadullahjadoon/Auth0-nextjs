"use client";

import { useState } from "react";
import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

interface AccountTransaction {
  id: number;
  title: string;
  totalIncome: string;
  availableBalance: string;
  withdrawn: string;
}

export default function AccountsPage() {
  const [accounts] = useState<AccountTransaction[]>([
    {
      id: 1,
      title: "Account 1",
      totalIncome: "$45,890.50",
      availableBalance: "$32,500.00",
      withdrawn: "$13,390.50",
    },
    {
      id: 2,
      title: "Account 2",
      totalIncome: "$58,250.75",
      availableBalance: "$42,100.00",
      withdrawn: "$16,150.75",
    },
    {
      id: 3,
      title: "Account 3",
      totalIncome: "$39,600.00",
      availableBalance: "$28,700.00",
      withdrawn: "$10,900.00",
    },
    {
      id: 4,
      title: "Account 4",
      totalIncome: "$52,100.25",
      availableBalance: "$38,900.00",
      withdrawn: "$13,200.25",
    },
    {
      id: 5,
      title: "Account 5",
      totalIncome: "$67,500.00",
      availableBalance: "$51,200.00",
      withdrawn: "$16,300.00",
    },
    {
      id: 6,
      title: "Account 6",
      totalIncome: "$41,350.80",
      availableBalance: "$30,250.00",
      withdrawn: "$11,100.80",
    },
    {
      id: 7,
      title: "Account 7",
      totalIncome: "$55,800.50",
      availableBalance: "$41,600.00",
      withdrawn: "$14,200.50",
    },
    {
      id: 8,
      title: "Account 8",
      totalIncome: "$48,900.00",
      availableBalance: "$35,800.00",
      withdrawn: "$13,100.00",
    },
    {
      id: 9,
      title: "Account 9",
      totalIncome: "$72,300.25",
      availableBalance: "$54,500.00",
      withdrawn: "$17,800.25",
    },
  ]);

  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>

      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        <div className="w-full p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Accounts/Transaction</h1>
            <p className="text-gray-600 mt-1">View account balances and transaction details</p>
          </div>

          {/* Grid Container */}
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(3, 346px)" }}>
            {accounts.map((account) => (
              <div
                key={account.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300"
                style={{ width: "346px", height: "120px" }}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200 h-14">
                  <h3 className="text-lg font-bold text-gray-900">{account.title}</h3>
                  <button className="text-gray-400 hover:text-gray-600 text-2xl">⋯</button>
                </div>

                {/* Card Body */}
                <div className="p-4 grid grid-cols-3 gap-3 h-[calc(100%-56px)]">
                  {/* Total Income */}
                  <div className="flex flex-col justify-center">
                    <p className="text-xs text-gray-500 font-semibold">TOTAL INCOME</p>
                    <p className="text-sm font-bold text-green-600">{account.totalIncome}</p>
                  </div>

                  {/* Available Balance */}
                  <div className="flex flex-col justify-center">
                    <p className="text-xs text-gray-500 font-semibold">AVAILABLE</p>
                    <p className="text-sm font-bold text-blue-600">{account.availableBalance}</p>
                  </div>

                  {/* Withdrawn */}
                  <div className="flex flex-col justify-center">
                    <p className="text-xs text-gray-500 font-semibold">WITHDRAWN</p>
                    <p className="text-sm font-bold text-orange-600">{account.withdrawn}</p>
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
