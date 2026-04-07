"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/Common/Footer";
import Header from "./components/Common/Header";
import { Provider } from "react-redux";
import { store } from "@/Redux/store";
import { Toaster } from "sonner";
import { Suspense } from "react";
import { CenterLoader } from "./components/Common/center-loader";
import { TimedLoader } from "./components/Common/time-loader";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// export const metadata = {
//     title: "Cloud State", // default site title
//     description: "Cloud State web store",
//     keywords: ["Cloud State", "ecommerce", "shop", "store"],
//     authors: [{ name: "Cloud State", url: "https://cloudestatetech.com" }],
//     creator: "Cloud State",
//     icons: {
//         icon: "/img/favicon.png", // standard favicon
//         shortcut: "/img/favicon.png", // shortcut icon
//         apple: "/img/favicon.png", // apple touch icon
//     },
// };

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1.0"
                />

                <link rel="icon" href="/img/favicon.png" type="image/x-icon" />
                <link
                    rel="shortcut icon"
                    href="/img/favicon.png"
                    type="image/x-icon"
                />
                <title>Cloud State</title>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
                    rel="stylesheet"
                />

               
            </head>

            <Provider store={store}>
                <body
                    suppressHydrationWarning
                    className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
                >
                    <Header />
                    <main className="relative bg-white overflow-hidden">
                        <Suspense fallback={<CenterLoader />}>
                            <TimedLoader> {children}</TimedLoader>
                        </Suspense>
                    </main>
                    <Footer />
                    <Toaster position="top-center" />
                </body>
            </Provider>
        </html>
    );
}
