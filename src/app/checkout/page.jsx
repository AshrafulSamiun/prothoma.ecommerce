import { CheckoutViews } from "@/modules/checkout/ui/views/checkout-views";
import React, { Suspense } from "react";
import { CenterLoader } from "../components/Common/center-loader";
import { TimedLoader } from "../components/Common/time-loader";

const Page = () => {
    return (
        <>
            <Suspense fallback={<CenterLoader />}>
                <TimedLoader>
                    <CheckoutViews />
                </TimedLoader>
            </Suspense>
        </>
    );
};

export default Page;
