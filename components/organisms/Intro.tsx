'use client';
import Avatar from '@/components/atoms/Avatar';
import Banner from '@/components/organisms/Banner';
import BlurFade from '@/components/magicui/blur-fade';
import SocialLinks from './SocialLinks';
import { useTranslations, useLocale } from "next-intl";
import { personalInfo } from '@/data/personal-info';

export default function Intro() {
	const t = useTranslations('home.sections.intro');
	const locale = useLocale() as 'vi' | 'en';
	const currentPersonalInfo = personalInfo[locale] || personalInfo['en']; // Add fallback
	
	const animationStep = 0.03; // Reduced from 0.05
	const animationDelay = 0.1; // Reduced from 0.25

	const calculateDelay = (step: number = 0) => animationDelay + step * animationStep;

	return (
		<div
			className="h-full flex flex-col text-center items-center justify-center w-full space-y-4 sm:space-y-6 print:justify-start print:text-start print:items-start print:space-y-2 print:w-full print:px-0 px-4 sm:px-6 md:px-8 lg:px-0">

			<BlurFade delay={calculateDelay()} className={'print:blur-none! print:opacity-100! print:animate-none!'}>
				<Avatar/>
			</BlurFade>

			<BlurFade delay={calculateDelay(1)} className={'print:blur-none! print:opacity-100! print:animate-none! print:hidden'}>
				<Banner/>
			</BlurFade>

			{/* Main Hero Content */}
			<BlurFade delay={calculateDelay(2)} className={'print:blur-none! print:opacity-100! print:animate-none! lg:w-2/3'}>
				{/* Screen Version - Responsive Hero Section */}
				<div className="print:hidden">
					<h1 className="text-2xl text-center subpixel-antialiased sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl xl:leading-[70px] font-extrabold text-foreground mb-2 px-4 sm:px-0">
						{t.rich('greeting', {
							name: (chunks: React.ReactNode) => (
								<span className="text-gradient block sm:inline">{chunks}</span>
							),
							role: (chunks: React.ReactNode) => (
								<span className="text-primary block sm:inline">{chunks}</span>
							)
						})}
					</h1>
					
					{/* Location Display for Screen - Enhanced Responsive */}
					<div className="flex items-center justify-center gap-2 mt-3 mb-4 px-4 sm:px-0">
						<svg className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
						</svg>
						<span className="text-sm sm:text-base md:text-lg font-medium text-muted-foreground text-center">
							{currentPersonalInfo.location}
						</span>
					</div>
				</div>

				{/* Print Version */}
				<div className="hidden print:flex flex-col mt-0 mb-0">
					<h1 className="subpixel-antialiased font-extrabold text-foreground flex-col text-3xl mb-1">
						{currentPersonalInfo.name}
					</h1>
					<h2 className="text-xl font-semibold text-primary mb-1">
						{currentPersonalInfo.title}
					</h2>
					<small className="text-muted-foreground text-sm font-medium flex items-center gap-1">
						<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
						</svg>
						{currentPersonalInfo.location}
					</small>
				</div>
			</BlurFade>

			{/* Subtitle/Description - Enhanced Responsive */}
			<BlurFade delay={calculateDelay(3)} className={'print:blur-none! print:opacity-100! print:animate-none!'}>
				<p className="text-base sm:text-lg md:text-xl subpixel-antialiased font-medium text-muted-foreground leading-relaxed print:hidden max-w-2xl mx-auto px-4 sm:px-6 md:px-0 text-center">
					{t('subtitle')}
				</p>
				<p className="hidden print:block text-base subpixel-antialiased font-medium text-muted-foreground leading-relaxed pb-1 mb-0 max-w-none">
					{currentPersonalInfo.summary}
				</p>
			</BlurFade>

			{/* Social Links */}
			<BlurFade delay={calculateDelay(4)} className={'print:blur-none! print:opacity-100! print:animate-none!'}>
				<SocialLinks type={'plain'} />
			</BlurFade>
		</div>
	);
}
