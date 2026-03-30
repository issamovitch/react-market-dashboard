type Props = {
    data: any[];
};

export default function SentimentGauge({ data }: Props) {
    if (!data.length) return null;

    const positives = data.filter(
        (d) => d.price_change_percentage_24h > 0
    ).length;

    const percentage = Math.round((positives / data.length) * 100);

    let label = "Neutral";
    let colorClass = "bg-gray-400";
    if (percentage > 60) {
        label = "Bullish";
        colorClass = "bg-success-500";
    }
    if (percentage < 40) {
        label = "Bearish";
        colorClass = "bg-error-500";
    }

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-theme-sm dark:bg-gray-dark dark:border-gray-800">
            <div className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Market Sentiment
            </div>

            <div className="flex items-end gap-3">
                <div className="text-5xl font-extrabold text-gray-900 dark:text-white">{percentage}%</div>
                <div className={`text-lg font-bold mb-1 uppercase tracking-wider ${
                    label === "Bullish" ? "text-success-500" : label === "Bearish" ? "text-error-500" : "text-gray-500"
                }`}>
                    {label}
                </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                Showing the percentage of assets currently trading in green.
            </p>

            <div className="mt-8">
                <div className="w-full bg-gray-100 dark:bg-gray-950 h-3 rounded-full overflow-hidden">
                    <div
                        className={`h-full transition-all duration-1000 ease-out ${colorClass}`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <div className="flex justify-between mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <span>Bearish</span>
                    <span>Neutral</span>
                    <span>Bullish</span>
                </div>
            </div>
        </div>
    );
}