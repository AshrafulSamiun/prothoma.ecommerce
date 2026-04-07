import { CenterLoader } from "@/app/components/Common/center-loader";
import { TimedLoader } from "@/app/components/Common/time-loader";
import { PayoutView } from "@/modules/checkout/ui/views/payout-view";
import React, { Suspense } from "react";

const Page = () => {
    return (
        <>
            <Suspense fallback={<CenterLoader />}>
                <TimedLoader>
                    <PayoutView />
                </TimedLoader>
            </Suspense>
        </>
    );
};

export default Page;
