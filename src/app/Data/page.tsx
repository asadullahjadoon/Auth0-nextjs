"use client";

import Image from "next/image";
import { useEffect, useState, useMemo } from "react";

export default function DashboardBoxes({ userEmail }: { userEmail?: string }) {
  const [stats, setStats] = useState<Array<{ title: string; value: number; icon: string; bg: string }>>([]);

  const userStatsData = useMemo(() => ({
    "admin@gmail.com": [
      { title: "Drivers On Job", value: 25, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
      { title: "Active Orders", value: 42, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
      { title: "Completed Orders", value: 356, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
      { title: "Active Drivers", value: 38, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
      { title: "Available Drivers", value: 45, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
      { title: "Inactive Drivers", value: 12, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
    ],
    "worker1@gmail.com": [
      { title: "Drivers On Job", value: 15, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
      { title: "Active Orders", value: 28, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
      { title: "Completed Orders", value: 215, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
      { title: "Active Drivers", value: 22, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
      { title: "Available Drivers", value: 30, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
      { title: "Inactive Drivers", value: 8, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
    ],
    "worker2@gmail.com": [
      { title: "Drivers On Job", value: 18, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
      { title: "Active Orders", value: 35, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
      { title: "Completed Orders", value: 289, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
      { title: "Active Drivers", value: 28, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
      { title: "Available Drivers", value: 38, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
      { title: "Inactive Drivers", value: 10, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
    ],
    "manager@gmail.com": [
      { title: "Drivers On Job", value: 32, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
      { title: "Active Orders", value: 58, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
      { title: "Completed Orders", value: 445, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
      { title: "Active Drivers", value: 50, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
      { title: "Available Drivers", value: 62, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
      { title: "Inactive Drivers", value: 15, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
    ],
  }), []);

  useEffect(() => {
    // Get email from localStorage or props
    const email = userEmail || localStorage.getItem("loginEmail") || "admin@gmail.com";

    // Try fetching dynamic data from server API first, fallback to static mapping
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/dashboard?email=${encodeURIComponent(email)}`);
        if (res.ok) {
          const json = await res.json();
          if (json?.stats) {
            setStats(json.stats);
            return;
          }
        }
      } catch (_err) {
        // ignore and fallback
      }

      const userStats = userStatsData[email as keyof typeof userStatsData] || userStatsData["admin@gmail.com"];
      setStats(userStats);
    };

    fetchData();
  }, [userEmail, userStatsData]);

  return (
    <div className=" bg-gray-100 flex justify-center items-center p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {stats.map((stat, index) => (
          <div
            key={index}
            className="w-[346px] h-[120px] bg-white rounded shadow flex items-center gap-4 p-4 hover:shadow-lg transition"
          >
            {/* ICON BACKGROUND */}
            <div
              className={`w-[60px] h-[60px] rounded-full flex items-center justify-center ${stat.bg}`}
            >
              <Image
                src={stat.icon}
                alt={stat.title}
                width={36}
                height={36}
              />
            </div>

            {/* TEXT + NUMBER */}
            <div className="flex flex-col">
              <span className="text-sm text-gray-600 font-medium">
                {stat.title}
              </span>
              <span className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}




