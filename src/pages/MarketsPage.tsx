import { useEffect, useState } from "react";
import {
    getCryptoMarkets,
    getForexMarkets,
    getStockMarkets,
    getFuturesMarkets,
} from "../services/marketService";
import MarketTable from "../components/MarketTable";
import FilterBar from "../components/FilterBar";

export default function MarketsPage() {
    const [data, setData] = useState<any[]>([]);
    const [filter, setFilter] = useState("crypto");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        document.title = "MarketDash - Markets";
    }, []);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const loadData = async () => {
            try {
                let result: any[] = [];

                if (filter === "crypto") {
                    result = await getCryptoMarkets();
                }

                if (filter === "forex") {
                    result = await getForexMarkets();
                }

                if (filter === "stocks") {
                    result = await getStockMarkets();
                }

                if (filter === "futures") {
                    result = await getFuturesMarkets();
                }

                if (isMounted) {
                    setData(result || []);
                }
            } catch (err) {
                console.error("Markets load error:", err);
                if (isMounted) setData([]);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        loadData();

        return () => {
            isMounted = false;
        };
    }, [filter]);

    return (
        <div className="space-y-6">
            <FilterBar filter={filter} setFilter={setFilter} />
            <MarketTable data={data} loading={loading} filter={filter} />
        </div>
    );
}