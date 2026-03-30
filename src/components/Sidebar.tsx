import { NavLink } from "react-router-dom";


export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r border-gray-200 hidden md:block dark:bg-gray-dark dark:border-gray-800">
            <div className="p-6 text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">M</span>
                </div>
                MarketDash
            </div>

            <nav className="mt-4 px-4 space-y-1">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/markets"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    Markets
                </NavLink>

                <NavLink
                    to="/analysis"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    Market Analysis
                </NavLink>

                <NavLink
                    to="/watchlist"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    Watchlist
                </NavLink>

                <NavLink
                    to="/news"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    News
                </NavLink>

                <NavLink
                    to="/calendar"
                    className={({ isActive }) =>
                        `menu-item ${isActive ? "menu-item-active" : "menu-item-inactive"}`
                    }
                >
                    Economic Calendar
                </NavLink>
            </nav>
        </aside>
    );
}