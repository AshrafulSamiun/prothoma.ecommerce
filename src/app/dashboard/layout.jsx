"use client"; // important so we can use hooks

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Sidebar from "../components/VendorDashboard/Sidebar";

export default function DashboardLayout({ children }) {
    const router = useRouter();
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
                <Sidebar role="user" />

                <div className="flex-1 flex flex-col">
                    {/* Page Content */}
                    <main className="flex-1 p-6 overflow-y-auto">
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
