"use client";
import { useEffect, useState } from "react";
import { CenterLoader } from "./center-loader";

export const TimedLoader = ({ children }) => {
    const [showLoader, setShowLoader] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowLoader(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    if (showLoader) return <CenterLoader />;

    return children;
};
