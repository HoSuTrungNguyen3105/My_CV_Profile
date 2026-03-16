import '../styles/globals.css';
import 'react-tooltip/dist/react-tooltip.css';

import React from 'react';
import { Metadata, Viewport } from 'next';
import { EMAILS } from '@/utils/config';


type Props = {
	children: React.ReactNode
}

export const metadata: Metadata = {
	metadataBase: new URL('https://hosutrungnguyencv.vercel.app'), // Update with your domain
	referrer: 'strict-origin-when-cross-origin',
	title: {
		default: 'Hồ Sử Trung Nguyên',
		template: '%s | Hồ Sử Trung Nguyên',
	},
	description: 'Personal website of Hồ Sử Trung Nguyên. A Web Developer and Information Technology student specializing in Full-stack development with experience in React, Node.js, and TypeScript.',
	keywords: [
		'Hồ Sử Trung Nguyên',
		'Ho Su Trung Nguyen',
		'web developer',
		'full-stack developer',
		'frontend developer',
		'backend developer',
		'typescript',
		'next.js',
		'react',
		'node.js',
		'personal website',
		'CV',
		'portfolio'
	],
	manifest: '/manifest.webmanifest',
	icons: {
		icon: [
			{ url: '/favicons/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
			{ url: '/favicons/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
			{ url: '/favicons/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
			{ url: '/favicons/favicon.ico', type: 'image/x-icon' },
			{ url: '/favicons/favicon.svg', type: 'image/svg+xml' }
		],
		shortcut: [
			{ url: '/favicons/favicon.ico', type: 'image/x-icon' }
		],
		apple: [
			{ url: '/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
		],
		other: [
			{ rel: 'mask-icon', url: '/favicons/safari-pinned-tab.svg', color: '#FFFFFF' }
		]
	},
	applicationName: 'Hồ Sử Trung Nguyên CV',
	appleWebApp: {
		title: 'Hồ Sử Trung Nguyên',
	},
	alternates: {
		types: {
			'application/rss+xml': '/rss.xml',
		}
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true
		}
	},
	openGraph: {
		type: 'profile',
		locale: 'vi_VN',
		url: 'https://hosutrungnguyencv.vercel.app',
		siteName: 'Hồ Sử Trung Nguyên CV',
		title: 'Web Developer | Hồ Sử Trung Nguyên',
		description: 'Xin chào, tôi là Hồ Sử Trung Nguyên. Tôi chuyên về phát triển web full-stack với kinh nghiệm trong React, Node.js và TypeScript.',
		firstName: 'Trung Nguyên',
		lastName: 'Hồ Sử',
		gender: 'Male',
		username: 'HoSuTrungNguyen3105',
		emails: [
			EMAILS.CONTACT,
		]
	},
	twitter: {
		title: 'Web Developer | Hồ Sử Trung Nguyên',
		description: 'Xin chào, tôi là Hồ Sử Trung Nguyên. Tôi chuyên về phát triển web full-stack với kinh nghiệm trong React, Node.js và TypeScript.',
		creator: '@HoSuTrungNguyen3105',
		site: 'https://hosutrungnguyencv.vercel.app',
		card: 'summary_large_image'
	}
};

export const viewport: Viewport = {
	themeColor: '#FFFFFF',
	width: 'device-width',
	initialScale: 1,
	colorScheme: 'light dark',
};

export default function RootLayout({
									   children,
								   }: Props) {
	return children;
}