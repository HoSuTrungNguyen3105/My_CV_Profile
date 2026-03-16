import React from 'react';
import { cn } from '@/utils';
import { GoogleTagManager } from '@next/third-parties/google';
import Providers from './providers/Providers';
import { Space_Grotesk, Fraunces, JetBrains_Mono } from 'next/font/google';
import CrowdinInContext from './providers/CrowdinInContext';
import Head from 'next/head';

// Expressive sans-serif font for body text and UI - Optimized
const spaceGrotesk = Space_Grotesk({
	subsets: ['latin'],
	weight: ['400', '500', '600'],
	style: ['normal'],
	display: 'swap',
	preload: true,
	fallback: [
		'-apple-system',
		'BlinkMacSystemFont',
		'Segoe UI',
		'Roboto',
		'Helvetica Neue',
		'Arial',
		'sans-serif'
	],
	variable: '--font-sans',
});

// Distinct serif font for headings and emphasis - Optimized
const fraunces = Fraunces({
	subsets: ['latin'],
	weight: ['500', '600', '700'],
	style: ['normal'],
	display: 'swap',
	preload: true,
	fallback: [
		'Georgia',
		'Times New Roman',
		'serif'
	],
	variable: '--font-serif',
});

// Professional Monospace font for code and technical content - Optimized
const jetbrainsMono = JetBrains_Mono({
	subsets: ['latin'],
	weight: ['400', '500'],
	style: ['normal'],
	display: 'swap',
	preload: false, // Only load when needed
	fallback: [
		'Fira Code',
		'Consolas',
		'Liberation Mono',
		'Menlo',
		'Courier',
		'monospace'
	],
	variable: '--font-mono',
});


type Props = {
	children?: React.ReactNode;
	locale?: string;
	enableCrowdin?: boolean;
}

export default function Document({ children, locale, enableCrowdin }: Props) {
	return (
		<html lang={locale ?? 'en'} className={cn('scroll-smooth', spaceGrotesk.variable, fraunces.variable, jetbrainsMono.variable)} suppressHydrationWarning>
		<Head>
			{/* Performance optimizations */}
			<link rel="dns-prefetch" href="https://fonts.googleapis.com"/>
			<link rel="dns-prefetch" href="https://fonts.gstatic.com"/>
			<link rel="dns-prefetch" href="https://github.githubassets.com"/>
			<link rel="dns-prefetch" href="https://avatars.githubusercontent.com"/>
			<link rel="dns-prefetch" href="https://github-cloud.s3.amazonaws.com"/>
			<link rel="dns-prefetch" href="https://user-images.githubusercontent.com/"/>
			
			{/* Preconnect to critical resources */}
			<link rel="preconnect" href="https://fonts.googleapis.com"/>
			<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
			<link rel="preconnect" href="https://github.githubassets.com" crossOrigin="anonymous"/>
			<link rel="preconnect" href="https://avatars.githubusercontent.com"/>
			
			{/* Resource hints for better performance */}
			<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/>
			<meta httpEquiv="x-ua-compatible" content="ie=edge"/>
		</Head>
		<CrowdinInContext enable={enableCrowdin}/>
		<GoogleTagManager gtmId="GTM-W3MWWW92"/>
		<body className="bg-background text-foreground antialiased overflow-x-hidden">
		<Providers>
			{children}
		</Providers>
		</body>
		</html>
	);
}
