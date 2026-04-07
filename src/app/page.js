import { HomePageViews } from "@/modules/home-page/ui/views/home-page-views";

export const metadata = {
    title: "Free Soul | Home",
    description: "Free Soul clothing brand storefront",
    icons: {
        icon: "/favicon.png",
    },
};

export default function Home() {
    return <HomePageViews />;
}
