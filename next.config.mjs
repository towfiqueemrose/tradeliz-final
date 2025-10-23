/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'tradeliz.com',
            },
            {
                protocol: process.env.NEXT_PUBLIC_API_URL?.split("://")[0] || "http",
                hostname: process.env.NEXT_PUBLIC_API_URL?.split("://")[1].split(":")[0] || "localhost",
                port: process.env.NEXT_PUBLIC_API_URL?.split(":")[2] || "",
              },
            {
                protocol: 'https',
                hostname: 'plus.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            {
                protocol: 'http',
                hostname: '127.0.0.1',
                port: '8000',
                pathname: '/storage/**',
              },
        
        ],
    },
};

export default nextConfig;
