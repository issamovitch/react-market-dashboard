const data = [
    { name: "BTC", price: "$67,200", change: "+2.3%", image: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png" },
    { name: "ETH", price: "$3,500", change: "+1.5%", image: "https://assets.coingecko.com/coins/images/279/small/ethereum.png" },

    { name: "EUR/USD", price: "1.08", change: "-0.4%", image: "https://flagcdn.com/w40/eu.png", image2: "https://flagcdn.com/w40/us.png" },
    { name: "USD/JPY", price: "151.2", change: "+0.2%", image: "https://flagcdn.com/w40/us.png", image2: "https://flagcdn.com/w40/jp.png" },
    { name: "GBP/USD", price: "1.26", change: "+0.1%", image: "https://flagcdn.com/w40/gb.png", image2: "https://flagcdn.com/w40/us.png" },

    { name: "S&P 500", price: "5,120", change: "+0.8%", image: "https://s3-symbol-logo.tradingview.com/indices/s-and-p-500--big.svg" },
    { name: "NASDAQ 100", price: "18,000", change: "+1.1%", image: "https://s3-symbol-logo.tradingview.com/indices/nasdaq-100--big.svg" },
];

export default function StatsCards() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {data.slice(0, 4).map((item) => (
                <div
                    key={item.name}
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-theme-sm hover:shadow-theme-md transition-all duration-300 dark:bg-gray-dark dark:border-gray-800"
                >
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            {item.name}
                        </div>
                        <div className="flex items-center">
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-12 h-12 rounded-full object-contain bg-gray-200 z-10 border-2 border-white dark:border-gray-900"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = "/No_Image_Available.jpg";
                                }}
                            />
                            {item.image2 && (
                                <img 
                                    src={item.image2} 
                                    alt={item.name} 
                                    className="w-12 h-12 rounded-full object-contain bg-gray-200 -ml-4 border-2 border-white dark:border-gray-900"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            )}
                        </div>
                    </div>

                    <div className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                        {item.price}
                    </div>

                    <div
                        className={`mt-2 flex items-center text-sm font-medium ${
                            item.change.startsWith("+")
                                ? "text-success-600 dark:text-success-500"
                                : "text-error-600 dark:text-error-500"
                        }`}
                    >
                        <span className="mr-1">
                            {item.change.startsWith("+") ? "↑" : "↓"}
                        </span>
                        {item.change}
                    </div>
                </div>
            ))}
        </div>
    );
}