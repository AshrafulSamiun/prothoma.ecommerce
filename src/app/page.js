import { HomePageViews } from "@/modules/home-page/ui/views/home-page-views";

export const metadata = {
    title: "Cloud State | Home",
    description: "Cloud State clothing brand storefront",
    icons: {
        icon: "/favicon.png",
    },
};

export default function Home() {
    return <HomePageViews />;
}
