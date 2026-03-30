import { useEffect, useState } from "react";
import {
    getWatchlist,
    removeFromWatchlist,
} from "../services/watchlistService";
import toast from "react-hot-toast";

export default function WatchlistPage() {
    const [data, setData] = useState<any[]>([]);

    const load = () => {
        setData(getWatchlist());
    };

    useEffect(() => {
        document.title = "MarketDash - Watchlist";
    }, []);

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="rounded-xl border border-gray-200 bg-white shadow-theme-sm overflow-hidden dark:bg-gray-dark dark:border-gray-800">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your Watchlist</h3>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 dark:bg-gray-950 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-800">
                    {data.length} Assets
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 dark:bg-gray-950/50 border-b border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">
                            <th className="px-6 py-4">Asset</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {data.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/80 dark:hover:bg-white/5 transition-colors group">
                            <td className="px-6 py-4 flex items-center gap-3">
                                {item.image && (
                                    <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-1.5 overflow-hidden">
                                        <img src={item.image} className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <span className="font-bold text-gray-900 dark:text-white">{item.name}</span>
                                {item.symbol && <span className="text-xs text-gray-400 font-semibold uppercase">{item.symbol}</span>}
                            </td>

                            <td className="px-6 py-4">
                                <span className="font-bold text-gray-900 dark:text-white">
                                    ${item.current_price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                                </span>
                            </td>

                            <td className="px-6 py-4 text-right">
                                <button
                                    onClick={() => {
                                        removeFromWatchlist(item.id);
                                        toast.success(`${item.name} removed from watchlist`);
                                        load();
                                    }}
                                    className="text-xs font-bold text-error-500 hover:text-error-600 transition-colors uppercase tracking-wide border border-transparent hover:border-error-500/20 px-3 py-1.5 rounded-lg"
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {data.length === 0 && (
                <div className="p-16 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 dark:bg-gray-950 text-gray-300 dark:text-gray-700 mb-6 border border-gray-100 dark:border-gray-800">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Watchlist is Empty</h4>
                    <p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                        Start tracking your favorite assets by adding them from the Markets page.
                    </p>
                </div>
            )}
        </div>
    );
}