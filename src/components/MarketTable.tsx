import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToWatchlist } from "../services/watchlistService";
import toast from "react-hot-toast";

type Props = {
    data: any[];
    loading: boolean;
    filter?: string;
};

function Sparkline({ data, color }: { data: number[]; color: string }) {
    if (!data || data.length === 0) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min;
    const width = 120;
    const height = 48;

    const points = data
        .map((val, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - ((val - min) / (range || 1)) * height;
            return `${x},${y}`;
        })
        .join(" ");

    return (
        <div className="w-full h-full flex items-center px-2">
            <svg width="100%" height="80%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="overflow-visible border border-gray-150 bg-gray-50 dark:bg-white/5 ">
                <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                />
            </svg>
        </div>
    );
}

export default function MarketTable({ data, loading, filter }: Props) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState<"price" | "change" | null>(null);
    const [asc, setAsc] = useState(false);

    const handleGoToChart = (coin: any) => {
        let tvSymbol = "";

        if (filter === "crypto") {
            tvSymbol = `BINANCE:${coin.symbol.toUpperCase()}USDT`;
        } else if (filter === "forex") {
            // pair.name is "EUR/USD" or "USD/JPY"
            const cleanName = coin.name.replace("/", "");
            tvSymbol = `OANDA:${cleanName}`;
        } else if (filter === "stocks") {
            const symbol = coin.id.toUpperCase();
            // Most major US stocks and ETFs like SPY/QQQ are available via NASDAQ or AMEX/NYSE in TradingView
            // If we use just the symbol, TradingView's widget usually picks the best one.
            // But if the user wants specific sources, NASDAQ is more comprehensive than CBOE for these.
            tvSymbol = `NASDAQ:${symbol}`;
        } else if (filter === "futures") {
            // Futures use specific exchange prefixes (CME, NYMEX, COMEX, CBOT, ICE, CFE)
            const exchange = coin.exchange || "CME";
            tvSymbol = `${exchange}:${coin.id.toUpperCase()}`;
        } else {
            // Generic fallback
            tvSymbol = coin.symbol?.toUpperCase() || coin.id?.toUpperCase();
        }

        if (tvSymbol) {
            localStorage.setItem('chart-symbol', tvSymbol);
            navigate('/dashboard');
        }
    };

    const filtered = data
        .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
        );

    if (sortKey) {
        filtered.sort((a, b) => {
            const valA =
                sortKey === "price"
                    ? a.current_price
                    : a.price_change_percentage_24h;

            const valB =
                sortKey === "price"
                    ? b.current_price
                    : b.price_change_percentage_24h;

            return asc ? valA - valB : valB - valA;
        });
    }

    if (loading) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
                <div className="animate-spin inline-block w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full mb-4"></div>
                <div className="text-gray-500 dark:text-gray-400 font-medium">Loading markets...</div>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm overflow-hidden dark:bg-gray-dark dark:border-gray-800">
            {/* Search + controls */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Search asset..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 dark:bg-gray-950 dark:border-gray-800 dark:text-white transition-all"
                    />
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setSortKey("price");
                            setAsc(!asc);
                        }}
                        className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-all flex items-center gap-2 ${
                            sortKey === "price"
                                ? "bg-brand-50 border-brand-200 text-brand-600 dark:bg-brand-500/10 dark:border-brand-500/20 dark:text-brand-400"
                                : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-900"
                        }`}
                    >
                        Sort Price
                        {sortKey === "price" && (
                            <svg className={`w-3 h-3 transition-transform ${asc ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        )}
                    </button>

                    <button
                        onClick={() => {
                            setSortKey("change");
                            setAsc(!asc);
                        }}
                        className={`px-4 py-2.5 text-sm font-semibold rounded-lg border transition-all flex items-center gap-2 ${
                            sortKey === "change"
                                ? "bg-brand-50 border-brand-200 text-brand-600 dark:bg-brand-500/10 dark:border-brand-500/20 dark:text-brand-400"
                                : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-900"
                        }`}
                    >
                        Sort 24h %
                        {sortKey === "change" && (
                            <svg className={`w-3 h-3 transition-transform ${asc ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 dark:bg-gray-950/50 border-b border-gray-100 dark:border-gray-800">
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">24h Change</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Chart</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {filtered.slice(0, 20).map((coin) => (
                            <tr
                                key={coin.id}
                                className="hover:bg-gray-50/80 dark:hover:bg-white/5 transition-colors group"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-1 overflow-hidden z-10 border-2 border-white dark:border-gray-900">
                                                <img 
                                                    src={coin.image || "/No_Image_Available.jpg"} 
                                                    className="w-full h-full object-contain" 
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = "/No_Image_Available.jpg";
                                                    }}
                                                />
                                            </div>
                                            {coin.image2 && (
                                                <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-1 overflow-hidden -ml-3 border-2 border-white dark:border-gray-900">
                                                    <img 
                                                        src={coin.image2} 
                                                        className="w-full h-full object-contain" 
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).style.display = 'none';
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                        <span className="font-bold text-gray-900 dark:text-white">{coin.name}</span>
                                        <span className="text-xs text-gray-400 font-semibold uppercase">{coin.symbol}</span>
                                    </div>
                                </td>

                                <td className="px-6 py-4">
                                    <span className="font-bold text-gray-900 dark:text-white">
                                        ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                                    </span>
                                </td>

                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                                            coin.price_change_percentage_24h > 0
                                                ? "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500"
                                                : "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-500"
                                        }`}
                                    >
                                        <svg className={`w-3 h-3 ${coin.price_change_percentage_24h < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                        </svg>
                                        {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
                                    </span>
                                </td>

                                <td className="p-0 w-32 h-14">
                                    {coin.sparkline_in_7d && (
                                        <Sparkline 
                                            data={coin.sparkline_in_7d.price} 
                                            color={coin.price_change_percentage_24h > 0 ? "#10B981" : "#FF5B5B"} 
                                        />
                                    )}
                                </td>

                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button 
                                            onClick={() => handleGoToChart(coin)}
                                            className="inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 rounded-xl shadow-theme-sm hover:shadow-theme-md hover:-translate-y-0.5 transition-all active:scale-95 uppercase tracking-wider"
                                            title="View Chart"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                            Chart
                                        </button>
                                        <button 
                                            onClick={() => {
                                                addToWatchlist(coin);
                                                toast.success(`${coin.name} added to watchlist`);
                                            }}
                                            className="inline-flex items-center gap-2 px-3 py-2 text-[10px] font-bold text-white bg-brand-500 hover:bg-brand-600 rounded-xl shadow-theme-sm hover:shadow-theme-md transition-all active:scale-95 uppercase tracking-wider"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                                            </svg>
                                            Watch
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {filtered.length === 0 && !loading && (
                <div className="p-12 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 mb-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">No assets found matching "{search}"</p>
                </div>
            )}
        </div>
    );
}