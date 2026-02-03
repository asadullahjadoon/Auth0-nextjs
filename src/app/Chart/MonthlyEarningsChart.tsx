"use client";

import { useState } from "react";

const months = [
	"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec",
];

export default function MonthlyEarningsChart({ data }:{ data?: number[] }) {
	const [period, setPeriod] = useState("Monthly");
	const defaultData = [4500,5200,6100,5800,7200,8500,9100,8900,7600,8200,9500,10200];
	const values = data && data.length === 12 ? data : defaultData;

	const width = 500;
	const height = 350;
	const padding = 40;
	const availW = width - padding * 2;
	const availH = height - padding * 2;
	const maxVal = Math.max(...values);

	return (
		<div className="w-[500px] h-[350px]">
			<div className="bg-white rounded-lg shadow p-4 h-full flex flex-col">
				<div className="flex items-center justify-between mb-2">
					<h3 className="text-lg font-semibold">Earnings</h3>
					<div className="flex items-center gap-2">
						<span className="text-sm text-gray-600">{period}</span>
						<select value={period} onChange={(e)=>setPeriod(e.target.value)} className="px-2 py-1 border rounded text-sm">
							<option>Daily</option>
							<option>Weekly</option>
							<option>Monthly</option>
							<option>Yearly</option>
						</select>
					</div>
				</div>

				<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="mt-2">
					<rect x={0} y={0} width={width} height={height} fill="white" />

					{[0,0.25,0.5,0.75,1].map((t,i)=>{
						const y = padding + (1 - t) * availH;
						const v = Math.round(maxVal * t);
						return (
							<g key={i}>
								<line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f3f4f6" />
								<text x={padding - 8} y={y + 4} fontSize={11} fill="#9ca3af" textAnchor="end">{v}</text>
							</g>
						);
					})}

					{values.map((val, idx)=>{
						const x = padding + (idx / 11) * availW;
						const barW = Math.max(12, availW / 14);
						const h = (val / maxVal) * availH;
						const y = padding + (availH - h);
						return (
							<g key={idx}>
								<rect x={x - barW/2} y={y} width={barW} height={h} fill="#22c55e" rx={4} />
								<text x={x} y={height - padding + 16} fontSize={11} fill="#6b7280" textAnchor="middle">{months[idx]}</text>
							</g>
						);
					})}
				</svg>
			</div>
		</div>
	);
}
