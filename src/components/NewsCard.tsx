export default function NewsCard({ item }: { item: any }) {
    const formattedDate = item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : "";

    const getSourceStyles = (source: string) => {
        const s = source.toLowerCase();
        if (s.includes("bloomberg")) return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
        if (s.includes("reuters")) return "bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400 border-orange-200 dark:border-orange-500/20";
        if (s.includes("benzinga")) return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-200 dark:border-yellow-500/20";
        if (s.includes("investing")) return "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 border-brand-200 dark:border-brand-500/20";
        if (s.includes("republicworld") || s.includes("marketwatch")) return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 border-green-200 dark:border-green-500/20";
        if (s.includes("stock titan")) return "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400 border-purple-200 dark:border-purple-500/20";
        if (s.includes("bbc news")) return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 border-red-200 dark:border-red-500/20";
        if (s.includes("cnbc")) return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
        if (s.includes("yahoo finance")) return "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20";
        if (s.includes("forbes")) return "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600";
        if (s.includes("financial times") || s.includes("ft.com")) return "bg-pink-100 text-pink-700 dark:bg-pink-500/10 dark:text-pink-400 border-pink-200 dark:border-pink-500/20";
        if (s.includes("wsj") || s.includes("wall street journal")) return "bg-gray-800 text-white dark:bg-white dark:text-gray-900 border-gray-900 dark:border-gray-100";
        if (s.includes("business insider")) return "bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400 border-sky-200 dark:border-sky-500/20";
        if (s.includes("techcrunch")) return "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
        if (s.includes("abc news") || s.includes("abcnews.com")) return "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white";
        if (s.includes("yahoo entertainment")) return "bg-purple-600 text-white dark:bg-purple-500/10 dark:text-purple-400 border-purple-700 dark:border-purple-500/20";
        if (s.includes("al jazeera")) return "bg-amber-600 text-white dark:bg-amber-500/10 dark:text-amber-400 border-amber-700 dark:border-amber-500/20";
        if (s.includes("thestreet")) return "bg-blue-900 text-white dark:bg-blue-500/10 dark:text-blue-400 border-blue-950 dark:border-blue-500/20";
        if (s.includes("gizmodo")) return "bg-black text-white dark:bg-white dark:text-black border-black dark:border-white";
        if (s.includes("npr")) return "bg-blue-600 text-white dark:bg-blue-500/10 dark:text-blue-400 border-blue-700 dark:border-blue-500/20";
        if (s.includes("the verge")) return "bg-pink-600 text-white dark:bg-pink-500/10 dark:text-pink-400 border-pink-700 dark:border-pink-500/20";
        
        // Default gray
        return "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700";
    };

    return (
        <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-gray-200 bg-white shadow-theme-sm overflow-hidden hover:shadow-theme-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full dark:bg-gray-dark dark:border-gray-800"
        >
            <div className="relative overflow-hidden h-48">
                <img
                    src={item.image || "/No_Image_Available.jpg"}
                    alt={item.title || "News image"}
                    className="w-full h-full object-cover border-b border-gray-100 dark:border-gray-800 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                        const img = e.currentTarget;
                        if (!img.src.includes("No_Image_Available.jpg")) {
                            img.src = "/No_Image_Available.jpg";
                        }
                    }}
                />
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-[10px] text-gray-400 mb-4 uppercase tracking-wider font-bold">
                    <span className={`px-2 py-0.5 rounded border transition-colors ${getSourceStyles(item.source)}`}>
                        {item.source}
                    </span>
                    <span>{formattedDate}</span>
                </div>

                <div className="font-bold text-base text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-brand-500 transition-colors">
                    {item.title}
                </div>

                <div className="text-sm text-gray-500 dark:text-gray-400 mt-3 line-clamp-5 flex-grow leading-relaxed">
                    {item.description}
                </div>

                <div
                    className="inline-flex items-center mt-4 text-xs font-bold text-brand-500 group-hover:text-brand-600 dark:text-brand-400 dark:group-hover:text-brand-300 transition-colors uppercase tracking-wide"
                >
                    Read more
                    <svg className="ml-1 w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        </a>
    );
}