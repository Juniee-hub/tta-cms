/** @type {import('next').NextConfig} */
const url = new URL(process.env.NEXT_PUBLIC_BASE_URL);

const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    eslint: {
        ignoreDuringBuilds: true,
    },
    webpack: (config) => {
        config.cache = false; // Disable caching
        return config;
    },
    typescript: {
        ignoreBuildErrors: true, // Ignores TypeScript errors during build
    },
    images: {
        remotePatterns: [
            {
                protocol: url.protocol.replace(":", ""),  // 'http' or 'https'
                hostname: url.hostname,                     // e.g., '211.253.241.175'
                port: url.port,                             // e.g., '8090'
                pathname: '/api/v1/portal/cms/banners/file/**',
            },
        ],
        domains: ['211.253.241.175'],
    },
};

module.exports = nextConfig;
