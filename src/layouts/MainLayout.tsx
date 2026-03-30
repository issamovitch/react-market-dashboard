import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout() {
    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />

            <div className="flex flex-col flex-1">
                <Navbar />

                <main className="p-4 md:p-6 2xl:p-10 bg-gray-50 dark:bg-gray-950 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}