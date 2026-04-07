import { CompareViews } from "@/modules/compare/ui/views/compare-views";
import React, { Suspense } from "react";
import { CenterLoader } from "../components/Common/center-loader";
import { TimedLoader } from "../components/Common/time-loader";

const Page = () => {
    return (
        <>
            <Suspense fallback={<CenterLoader />}>
                <TimedLoader>
                    <CompareViews />
                </TimedLoader>
            </Suspense>
        </>
    );
};

export default Page;
