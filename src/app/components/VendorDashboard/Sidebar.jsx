"use client";
import React, { useEffect } from "react";
import {
    Home,
    LogOut,
    ShoppingBasket,
    Package,
    UserRound,
    SquareStack,
    Scale,
    Palette,
    Ruler,
    BlocksIcon,
    Package2Icon,
    BellDotIcon,
    TicketXIcon,
    UserCircle2,
    HeartIcon,
    Brain,
    HandshakeIcon,
    MapIcon,
    BugPlayIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "@/Redux/sidebarSlice";
import { logoutUser, checkUser, baseURL } from "@/Redux/hook/authHook";
import { setToken } from "@/Redux/sidebarSlice";
import { toast } from "sonner";
import Cookies from "js-cookie";

const Sidebar = ({ role }) => {
    const pathname = usePathname();
    const router = useRouter();
    const dispatch = useDispatch();

    const { isOpen, token } = useSelector((state) => state.filter);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(checkUser());
    }, [dispatch]);

    const getUserImage = () => {
        if (user?.user?.image?.path) {
            const path = user.user.image.path;
            if (path.startsWith('http')) return path;
            return `${baseURL.replace('/api', '')}${path.startsWith('/') ? '' : '/'}${path}`;
        }
        return null;
    };

    const userImage = getUserImage();

    const navItems = [
        {
            href: "/admin/dashboard",
            icon: <Home size={15} />,
            label: "Dashboard",
        },
        {
            href: "/admin/category",
            icon: <SquareStack size={15} />,
            label: "Categorys",
        },
        { href: "/admin/units", icon: <Scale size={15} />, label: "Units" },
        { href: "/admin/color", icon: <Palette size={15} />, label: "Colors" },
        { href: "/admin/size", icon: <Ruler size={15} />, label: "Sizes" },
        {
            href: "/admin/products",
            icon: <ShoppingBasket size={15} />,
            label: "Products",
        },
        { href: "/admin/brands", icon: <Brain size={15} />, label: "Brands" },
        {
            href: "/admin/suppliers",
            icon: <HandshakeIcon size={15} />,
            label: "Supplier",
        },
        {
            href: "/admin/location",
            icon: <MapIcon size={15} />,
            label: "Location",
        },
        {
            href: "/admin/purchase",
            icon: <BugPlayIcon size={15} />,
            label: "Purchase",
        },
        {
            href: "/admin/purchase/return",
            icon: <BugPlayIcon size={15} />,
            label: "Purchase Return",
        },
        { href: "/admin/orders", icon: <Package size={15} />, label: "Orders" },
        {
            href: "/admin/blogs",
            icon: <BlocksIcon size={15} />,
            label: "Blogs",
        },
        {
            href: "/admin/profile",
            icon: <UserRound size={15} />,
            label: "Profile",
        },
    ];

    const userNavItems = [
        { href: "/dashboard", icon: <Home size={15} />, label: "Dashboard" },
        {
            href: "/dashboard/notifications",
            icon: <BellDotIcon size={15} />,
            label: "Notifications",
        },
        {
            href: "/dashboard/wishlist",
            icon: <HeartIcon size={15} />,
            label: "Wishlist",
        },
        {
            href: "/dashboard/my-orders",
            icon: <Package2Icon size={15} />,
            label: "My Orders",
        },
        {
            href: "/dashboard/refund-history",
            icon: <TicketXIcon size={15} />,
            label: "Refund History",
        },
        {
            href: "/dashboard/user-profile",
            icon: <UserCircle2 size={15} />,
            label: "Saved Address",
        },
    ];

    const menuItems = role === "admin" ? navItems : userNavItems;

    const logout = async () => {
        try {
            const res = await dispatch(logoutUser()).unwrap();

            if (res?.status) {
                dispatch(setToken(null));
                localStorage.removeItem("token");
                localStorage.removeItem("userId");
                Cookies.remove("token");

                if (isOpen) {
                    dispatch(toggleSidebar());
                }

                toast.success(res.message || "Logged out successfully.");
                router.push("/login");
            } else {
                toast.error(res?.message || "Logout failed.");
            }
        } catch (error) {
            dispatch(setToken(null));
            localStorage.removeItem("token");
            localStorage.removeItem("userId");
            Cookies.remove("token");

            if (isOpen) {
                dispatch(toggleSidebar());
            }

            toast.error(error?.message || error?.data?.message || "Logout failed.");
            router.push("/login");
        }
    };

    return (
        <>
            {/* 🔹 Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => dispatch(toggleSidebar())}
                />
            )}

            {/* 🔹 Sidebar */}
            <aside
                className={`
                    fixed md:static top-0 left-0 z-50 h-full
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                    w-48  bg-white shadow-lg flex flex-col
                    transition-transform duration-300
                    `}
            >
                {/* 🔹 Profile */}
                <div className="flex items-center flex-col py-3">
                    <div className="flex justify-between items-center">
                        {userImage ? (
                            <Image
                                width={20}
                                height={20}
                                className="w-10 h-10 border-orange-600 border-2 rounded-full object-cover"
                                src={userImage}
                                alt="User Avatar"
                            />
                        ) : (
                            <div className="w-10 h-10 border-orange-600 border-2 rounded-full bg-slate-200 flex items-center justify-center text-orange-600 font-bold">
                                {user?.user?.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>
                        )}
                        <h2 className="px-2 md:text-sm text-xs font-semibold mt-2">
                            {user?.user?.name || "User"}
                        </h2>
                    </div>

                    <p className="text-gray-500 md:text-sm text-[11px]">
                        {user?.user?.email || "email@example.com"}
                    </p>
                </div>

                <hr />

                {/* 🔹 Menu */}
                <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
                    {menuItems.map((item, i) => (
                        <Link
                            key={i}
                            href={item.href}
                            onClick={() => {
                                if (isOpen) {
                                    dispatch(toggleSidebar());
                                }
                            }}
                            className={`flex items-center  text-xs md:text-sm gap-1 px-2 py-1 rounded-lg transition ${
                                pathname === item.href
                                    ? "bg-orange-600 text-white font-semibold"
                                    : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                            }`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={logout}
                        className=" cursor-pointer flex text-xs md:text-sm items-center gap-1 w-full p-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                        <LogOut size={15} />
                        Logout
                    </button>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
