import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const email = (url.searchParams.get("email") || "admin@gmail.com").toLowerCase();

    // If an external API base is provided via env, proxy request to it
    const externalBase = process.env.EXTERNAL_API_BASE;
    if (externalBase) {
      try {
        const res = await fetch(`${externalBase.replace(/\/$/,"")}/dashboard?email=${encodeURIComponent(email)}`);
        const json = await res.json();
        return NextResponse.json(json);
      } catch (err) {
        // fall back to internal mock
      }
    }

    // Mock/dynamic response based on email
    const statsMap: Record<string, any> = {
      "admin@gmail.com": {
        stats: [
          { title: "Drivers On Job", value: 25, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
          { title: "Active Orders", value: 42, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
          { title: "Completed Orders", value: 356, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
          { title: "Active Drivers", value: 38, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
          { title: "Available Drivers", value: 45, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
          { title: "Inactive Drivers", value: 12, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
        ],
        driverData: { active: 38, inactive: 12, unavailable: 15 },
        monthly: [4500,5200,6100,5800,7200,8500,9100,8900,7600,8200,9500,10200],
        area: [45,52,48,65,72,68,58]
      },
      "worker1@gmail.com": {
        stats: [
          { title: "Drivers On Job", value: 15, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
          { title: "Active Orders", value: 28, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
          { title: "Completed Orders", value: 215, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
          { title: "Active Drivers", value: 22, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
          { title: "Available Drivers", value: 30, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
          { title: "Inactive Drivers", value: 8, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
        ],
        driverData: { active: 22, inactive: 8, unavailable: 10 },
        monthly: [3500,4200,5000,4600,5400,6000,7200,7000,6400,6800,7200,7800],
        area: [32,42,38,55,62,58,46]
      },
      "worker2@gmail.com": {
        stats: [
          { title: "Drivers On Job", value: 18, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
          { title: "Active Orders", value: 35, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
          { title: "Completed Orders", value: 289, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
          { title: "Active Drivers", value: 28, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
          { title: "Available Drivers", value: 38, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
          { title: "Inactive Drivers", value: 10, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
        ],
        driverData: { active: 28, inactive: 10, unavailable: 12 },
        monthly: [3800,4500,5200,5000,6100,7000,7600,7400,6900,7000,7700,8200],
        area: [38,48,44,60,68,64,54]
      },
      "manager@gmail.com": {
        stats: [
          { title: "Drivers On Job", value: 32, icon: "/box1-logo.png", bg: "bg-[#0055D7]" },
          { title: "Active Orders", value: 58, icon: "/box2-logo.png", bg: "bg-[#FF5701]" },
          { title: "Completed Orders", value: 445, icon: "/box3-logo.png", bg: "bg-[#00AA00]" },
          { title: "Active Drivers", value: 50, icon: "/box4-logo.png", bg: "bg-[#F00FBF]" },
          { title: "Available Drivers", value: 62, icon: "/box5-logo.png", bg: "bg-[#31CBAF]" },
          { title: "Inactive Drivers", value: 15, icon: "/box6-logo.png", bg: "bg-[#FFB822]" },
        ],
        driverData: { active: 50, inactive: 15, unavailable: 20 },
        monthly: [5200,6000,7000,6800,8200,9200,9800,9500,8500,9000,9800,10500],
        area: [55,62,58,75,82,78,68]
      }
    };

    const data = statsMap[email] || statsMap["admin@gmail.com"];

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: 'internal' }, { status: 500 });
  }
}
