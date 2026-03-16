'use client';
import { redirect } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { useEffect } from 'react';

export default function Page() {
	useEffect(() => {
		const acceptLanguage = navigator.language || 'en';
		const requestedLocales = [acceptLanguage]
			.map((locale) => locale.split('-')[0]);

		const matchedLocale = requestedLocales.find((locale) => routing.locales.includes(locale));
		const localeToRedirect = matchedLocale ?? routing.defaultLocale;

		window.location.href = `/${localeToRedirect}`;
	}, []);

	return (
		<div className="flex items-center justify-center min-h-screen">
			<div className="text-center">
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
				<p className="text-muted-foreground">Redirecting...</p>
			</div>
		</div>
	);
}
