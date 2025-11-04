/** @type {import('next').NextConfig} */
const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

// Try to safely extract protocol, hostname, and port
let protocol = "http";
let hostname = "localhost";
let port = "";

try {
  if (apiUrl.startsWith("http")) {
    const url = new URL(apiUrl);
    protocol = url.protocol.replace(":", "");
    hostname = url.hostname;
    port = url.port;
  }
} catch {
  // যদি /api/proxy বা relative path হয়, তাহলে default মানই থাকবে
}

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tradeliz.com",
      },
      {
        protocol,
        hostname,
        port,
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
