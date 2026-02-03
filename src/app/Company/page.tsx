"use client";

import Sidebar from "@/app/Siderbar/page";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

export default function CompanyPage() {
  return (
    <div className="main flex h-screen">
      <Auth0Provider>
        <Sidebar />
      </Auth0Provider>
      
      <div className="dashboard w-4/5 bg-gray-100 text-gray-800 overflow-y-auto">
        <div className="w-full p-6">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Company</h1>
              <p className="text-gray-600 mt-1">Company Overview and Statistics</p>
            </div>
            <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition duration-300">
              REQUEST FOR EDIT ACCESS
            </button>
          </div>

          <div className="flex flex-col items-center space-y-6">
            {/* Box 1 */}
            <div className="bg-white rounded-lg shadow p-6" style={{ width: "1100px", height: "150px" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Company Overview</h2>
              <p className="text-gray-600">
                Manage company information, profile, and key metrics in one place.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-white rounded-lg shadow p-6" style={{ width: "1100px", height: "150px" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Performance Metrics</h2>
              <p className="text-gray-600">
                Track company performance, revenue, and growth indicators.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-white rounded-lg shadow p-6" style={{ width: "1100px", height: "150px" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Team Members</h2>
              <p className="text-gray-600">
                View and manage company team members and their roles.
              </p>
            </div>

            {/* Box 4 */}
            <div className="bg-white rounded-lg shadow p-6" style={{ width: "1100px", height: "240px" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Company Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600">Company Name</p>
                  <p className="text-lg font-semibold text-gray-900">Tech Solutions Inc.</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Founded</p>
                  <p className="text-lg font-semibold text-gray-900">2020</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Employees</p>
                  <p className="text-lg font-semibold text-gray-900">250+</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="text-lg font-semibold text-gray-900">Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
