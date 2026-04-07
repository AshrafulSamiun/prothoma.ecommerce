"use client";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "../components/VendorDashboard/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { PanelLeftIcon } from "lucide-react";
import { toggleSidebar } from "@/Redux/sidebarSlice";

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const dispatch = useDispatch();
    const pathname = usePathname();
    const { token } = useSelector((state) => state.filter);

    useEffect(() => {
        if (!token) {
            router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
    }, [router, pathname, token]);

    return (
        <>
            <div className="flex h-screen mx-auto bg-gray-50">
                <Sidebar role="admin" />

                <div className="flex-1 flex flex-col">
                    <div className="px-2 pt-2 md:hidden">
                        <button
                            type="button"
                            onClick={() => dispatch(toggleSidebar())}
                            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                        >
                            <PanelLeftIcon size={15} />
                            Menu
                        </button>
                    </div>
                    {/* Page Content */}
                    <main className="flex-1 md:p-6 p-2 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
