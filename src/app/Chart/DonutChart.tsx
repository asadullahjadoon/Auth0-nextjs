"use client";

import { useEffect, useMemo, useState } from "react";

interface DriverData { active:number; inactive:number; unavailable:number }

export default function DonutChart({ userEmail, driverData: driverDataProp }:{ userEmail?:string, driverData?: DriverData }){
	const [driverData,setDriverData]=useState<DriverData>(driverDataProp || {active:0,inactive:0,unavailable:0});
	const userDriverData = useMemo(()=>({
		"admin@gmail.com":{active:38,inactive:12,unavailable:15},
		"worker1@gmail.com":{active:22,inactive:8,unavailable:10},
		"worker2@gmail.com":{active:28,inactive:10,unavailable:12},
		"manager@gmail.com":{active:50,inactive:15,unavailable:20}
	}),[]);

	useEffect(()=>{
		if (driverDataProp) {
			setDriverData(driverDataProp);
			return;
		}

		const fetchData = async () => {
			const email = (userEmail||localStorage.getItem("loginEmail")||"admin@gmail.com") as keyof typeof userDriverData;
			try {
				const res = await fetch(`/api/dashboard?email=${encodeURIComponent(email)}`);
				if (res.ok) {
					const json = await res.json();
					if (json?.driverData) { setDriverData(json.driverData); return; }
				}
			} catch (_err) {
				// ignore
			}
			const data=userDriverData[email]||userDriverData["admin@gmail.com"];
			setDriverData(data);
		};
		fetchData();
	},[userEmail, userDriverData, driverDataProp]);

	const total=Math.max(1, driverData.active+driverData.inactive+driverData.unavailable);
	const parts=[{label:'Active',value:driverData.active,color:'#3b82f6'},{label:'Inactive',value:driverData.inactive,color:'#ef4444'},{label:'Unavailable',value:driverData.unavailable,color:'#22c55e'}];

	const radius=60; const circumference=2*Math.PI*radius; let offset=0;
	const chartWidth=500, chartHeight=350, cx=chartWidth/2, cy=chartHeight/2;

	return (
<div className=" w-[540px] h-[430px] flex items-center justify-center p-4 bg-white">


		<div className="w-[500px] h-[350px]">
			<div className="bg-white rounded-lg shadow p-4 h-full flex items-center justify-center">
				<svg width={chartWidth} height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
					<rect width={chartWidth} height={chartHeight} fill="#ffffff" />
					<text x={cx} y={28} fontSize={18} fontWeight={700} textAnchor="middle">Driver Status</text>

					{parts.map((p,i)=>{const len=(p.value/total)*circumference; const el=(
						<circle key={i} cx={cx} cy={cy} r={radius} fill="none" stroke={p.color} strokeWidth={radius/0.9} strokeDasharray={`${len} ${circumference-len}`} strokeDashoffset={-offset} strokeLinecap="butt" transform={`rotate(-90 ${cx} ${cy})`} />
					); offset+=len; return el;})}

					<circle cx={cx} cy={cy} r={radius/2} fill="white" stroke="#e5e7eb" strokeWidth={2} />
					<text x={cx} y={cy-6} fontSize={20} fontWeight={700} textAnchor="middle">{driverData.active+driverData.inactive+driverData.unavailable}</text>
					<text x={cx} y={cy+16} fontSize={12} fill="#6b7280" textAnchor="middle">Total</text>

					{parts.map((p,i)=> (
						<g key={i} transform={`translate(${16}, ${chartHeight-90 + i*20})`}>
							<rect width={12} height={12} fill={p.color} rx={2} />
							<text x={18} y={10} fontSize={12} fill="#111827">{p.label}: {p.value}</text>
						</g>
					))}
				</svg>
			</div>
		</div>
		</div>
	);
}
