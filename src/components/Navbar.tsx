export default function Navbar() {
    return (
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between dark:bg-gray-dark dark:border-gray-800 shadow-theme-xs">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard</h1>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 dark:bg-gray-900 dark:border-gray-800 dark:text-white transition-all w-64"
                    />
                </div>
                
            </div>
        </header>
    );
}