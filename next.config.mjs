/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "prothoma.regalknitwear.com",
            },
            {
                protocol: "http",
                hostname: "localhost",
                port: "8000",
            },
        ],
        unoptimized: true,
    },
};

export default nextConfig;
