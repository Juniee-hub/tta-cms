/** @type {import('next').NextConfig} */
const url = new URL(process.env.NEXT_PUBLIC_BASE_URL);
const advisorySystemUrl = new URL(process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL);

const nextConfig = {
    reactStrictMode: true,
    eslint: {
        ignoreDuringBuilds: true,
    },
    basePath: process.env.NEXT_PRE_FIX,
    assetPrefix: process.env.NEXT_PRE_FIX,
    async redirects() {
        return [
            {
                source: '/', // 루트로 오면
                destination: process.env.NEXT_PRE_FIX, // /cms로 보낸다
                permanent: false,
                basePath: false, // 중요! basePath를 중복 적용하지 않도록
            },
        ];
    },
    async rewrites() {
        return {
            beforeFiles: [
                {
                    source: '/api/proxy/:path*',
                    destination: `${process.env.NEXT_PUBLIC_BASE_URL}/api/:path*`,
                    basePath: false,
                },
                {
                    source: '/api/iso/:path*',
                    destination: `${process.env.NEXT_PUBLIC_ISO_API_URL}/api/v1/ISO/cms/:path*`,
                    basePath: false,
                },
                {
                    source: '/api/advisory/:path*',
                    destination: `${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/:path*`,
                    basePath: false,
                },
            ],
        };
    },
    typescript: {
        ignoreBuildErrors: true, // Ignores TypeScript errors during build
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https', // YouTube 이미지 URL은 HTTPS만 사용
                hostname: 'img.youtube.com',
                pathname: '/vi/**', // YouTube 썸네일 경로
            },
            {
                protocol: url.protocol.replace(':', ''), // 'http' or 'https'
                hostname: url.hostname, // e.g., '211.253.241.175'
                port: url.port, // e.g., '8090'
                pathname: '/api/v1/portal/cms/banners/file/**',
            },
        ],
        domains: ['211.253.241.175', 'img.youtube.com'],
    },
};

module.exports = nextConfig;
