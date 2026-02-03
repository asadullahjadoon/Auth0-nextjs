"use client";

import { useState } from "react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AreaChart({ data }: { data?: number[] }) {
	const [period, setPeriod] = useState("Weekly");
	const defaultData = [45, 52, 48, 65, 72, 68, 58];
	const values = data && data.length === 7 ? data : defaultData;

	const width = 1050;
	const height = 350;
	const padding = 40;
	const availW = width - padding * 2;
	const availH = height - padding * 2;
	const maxVal = Math.max(...values);

	// Create SVG path for line
	const points = values.map((val, idx) => {
		const x = padding + (idx / 6) * availW;
		const y = padding + availH - (val / maxVal) * availH;
		return { x, y, val };
	});

	const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
	const areaD =
		pathD +
		` L ${points[points.length - 1].x} ${padding + availH} L ${padding} ${padding + availH} Z`;

	return (
		<div className="w-full h-[350px] " >
			<div className="bg-white  rounded-lg shadow p-4 h-full flex flex-col ">
				<div className="flex items-center justify-between mb-2">
					<h3 className="text-lg font-semibold">Order Statistics</h3>
					<div className="flex items-center gap-2">
						<span className="text-sm text-gray-600">{period}</span>
						<select
							value={period}
							onChange={(e) => setPeriod(e.target.value)}
							className="px-2 py-1 border rounded text-sm"
						>
							<option>Daily</option>
							<option>Weekly</option>
							<option>Monthly</option>
						</select>
					</div>
				</div>

				<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="mt-2">
					<defs>
						{/* Gradient definition for area fill */}
						<linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
							<stop offset="0%" stopColor="#FF8C00" stopOpacity="0.3" />
							<stop offset="100%" stopColor="#FF8C00" stopOpacity="0.02" />
						</linearGradient>
					</defs>

					<rect x={0} y={0} width={width} height={height} fill="white" />

					{/* Grid lines and Y-axis labels */}
					{[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
						const y = padding + (1 - t) * availH;
						const v = Math.round(maxVal * t);
						return (
							<g key={i}>
								<line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#f3f4f6" />
								<text x={padding - 8} y={y + 4} fontSize={11} fill="#9ca3af" textAnchor="end">
									{v}
								</text>
							</g>
						);
					})}

					{/* Area fill */}
					<path d={areaD} fill="url(#areaGradient)" />

					{/* Line */}
					<path d={pathD} stroke="#FF8C00" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />

					{/* Data points (circles) */}
					{points.map((p, idx) => (
						<circle
							key={idx}
							cx={p.x}
							cy={p.y}
							r={5}
							fill="white"
							stroke="#FF8C00"
							strokeWidth={2}
							className="hover:r-6 transition"
						/>
					))}

					{/* X-axis labels */}
					{days.map((day, idx) => {
						const x = padding + (idx / 6) * availW;
						return (
							<text
								key={idx}
								x={x}
								y={height - padding + 16}
								fontSize={11}
								fill="#6b7280"
								textAnchor="middle"
							>
								{day}
							</text>
						);
					})}

					{/* Tooltip on hover (optional data labels) */}
					{points.map((p, idx) => (
						<text
							key={`label-${idx}`}
							x={p.x}
							y={p.y - 12}
							fontSize={10}
							fill="#FF8C00"
							fontWeight="600"
							textAnchor="middle"
							className="opacity-0 hover:opacity-100 transition"
						>
							{p.val}
						</text>
					))}
				</svg>
			</div>
		</div>
	);
}
