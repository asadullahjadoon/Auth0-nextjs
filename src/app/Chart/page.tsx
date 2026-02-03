"use client";

import MonthlyEarningsChart from "./MonthlyEarningsChart";
import DonutChart from "./DonutChart";
import AreaChart from "./AreaChart";

export default function Page() {
	return (
		<div className="w-full space-y-6">
			<div className="bg-white rounded-lg shadow p-6 w-full flex gap-12 items-stretch">
				<div className="flex-1 h-[350px] flex items-center justify-center">
					<MonthlyEarningsChart />
				</div>
				<div className="w-2"></div>
				<div className="flex-1 h-[350px] flex items-center justify-center">
					<DonutChart />
				</div>
			</div>
			<div className="bg-white rounded-lg shadow p-6 flex items-end justify-end w-[1170px]">
				<div className="h-[350px] flex items-center justify-center">
					<AreaChart />
				</div>
			</div>
		</div>
	);
}
