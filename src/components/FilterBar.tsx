type Props = {
    filter: string;
    setFilter: (value: string) => void;
};

export default function FilterBar({ filter, setFilter }: Props) {
    const items = ["crypto", "forex", "stocks", "futures"];

    return (
        <div className="flex gap-2 bg-white dark:bg-gray-dark p-1.5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-theme-xs inline-flex">
            {items.map((item) => (
                <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-5 py-2 text-sm font-bold transition-all uppercase tracking-wide
          ${
                        filter === item
                            ? "bg-brand-500 text-white shadow-theme-sm"
                            : "bg-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    }`}
                >
                    {item}
                </button>
            ))}
        </div>
    );
}