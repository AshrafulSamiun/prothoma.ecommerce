import { CartViews } from "@/modules/cart/ui/views/cart-views";
import React, { Suspense } from "react";
import { TimedLoader } from "../components/Common/time-loader";
import { CenterLoader } from "../components/Common/center-loader";

const Page = () => {
    return (
        <>
            <Suspense fallback={<CenterLoader />}>
                <TimedLoader>
                    <CartViews />
                </TimedLoader>
            </Suspense>
        </>
    );
};

export default Page;
