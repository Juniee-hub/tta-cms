/** @type {import('next').NextConfig} */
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
};

module.exports = nextConfig;
