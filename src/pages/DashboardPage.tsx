import { useEffect } from "react";
import StatsCards from "../components/StatsCards";
import MainChart from "../components/MainChart";

export default function DashboardPage() {
    useEffect(() => {
        document.title = "MarketDash - Dashboard";
    }, []);

    return (
        <div className="space-y-6">
            <StatsCards />
            <MainChart />
        </div>
    );
}