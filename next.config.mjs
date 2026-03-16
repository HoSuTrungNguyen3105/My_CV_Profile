import createPWAPlugin      from 'next-pwa';
import createNextIntlPlugin from 'next-intl/plugin';

const withPWA = createPWAPlugin({
	dest: 'public',
	register: true,
	skipWaiting: true,
	disable: process.env.NODE_ENV === 'development',
	// Performance optimizations
	runtimeCaching: [
		{
			urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
			handler: 'CacheFirst',
			options: {
				cacheName: 'google-fonts-cache',
				expiration: {
					maxEntries: 10,
					maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
				},
			},
		},
		{
			urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
			handler: 'CacheFirst',
			options: {
				cacheName: 'gstatic-fonts-cache',
				expiration: {
					maxEntries: 10,
					maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
				},
			},
		},
	],
})

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	reactStrictMode: true,
	trailingSlash: false,
	poweredByHeader: false, // Remove X-Powered-By header
	compress: true, // Enable gzip compression
	images: {
		qualities: [50, 75], // Reduced image qualities for faster loading
		unoptimized: true,
		formats: ['image/webp', 'image/avif'], // Modern image formats
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.discordapp.com'
			},
			{
				protocol: 'https',
				hostname: 'cdn.discord.com'
			},
			{
				protocol: 'https',
				hostname: 'avatars.githubusercontent.com'
			}
		]
	},
	// Performance optimizations
	experimental: {
		optimizeCss: true, // Enable CSS optimization
		optimizePackageImports: ['framer-motion', 'next-intl'], // Optimize specific packages
	},
	// Webpack optimizations
	webpack: (config, { dev, isServer }) => {
		if (!dev && !isServer) {
			// Production client-side optimizations
			config.optimization.splitChunks = {
				chunks: 'all',
				cacheGroups: {
					vendor: {
						test: /[\\/]node_modules[\\/]/,
						name: 'vendors',
						chunks: 'all',
					},
				},
			};
		}
		return config;
	},
}

const PLUGINS = [withPWA, withNextIntl];

export default PLUGINS.reduce((acc, plugin) => plugin(acc), nextConfig);
