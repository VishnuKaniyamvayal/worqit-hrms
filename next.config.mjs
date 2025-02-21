/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "www.perkosis.com"
            }
        ]
    }
};

export default nextConfig;
