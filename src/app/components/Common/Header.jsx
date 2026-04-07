import React from "react";
import SidebarLayout from "../SidebarLayout";
import { usePathname } from "next/navigation";

const Header = () => {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith("/admin");

    return (
        <div>
            {!isAdminRoute ? <SidebarLayout /> : null}
        </div>
    );
};

export default Header;
