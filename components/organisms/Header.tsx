'use client';
import CVDownloader from '@/components/molecules/CVDownloader';
import ThemeSwitcher from '@/components/molecules/ThemeSwitcher';
import { Link } from '@/i18n/navigation';
import Logo from '@/components/atoms/Logo';
import { HeartIcon } from '@heroicons/react/24/solid';
import { cn } from '@/utils';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import SupportModal from '../molecules/SupportModal';
import { useTranslations } from 'next-intl';

export default function Header() {
	const [supportModalOpen, setSupportModalOpen] = useState(false);
	const t = useTranslations('navigation');
	const navLinks = [
		{ href: '/#', label: `${t('about')}`, isExternal: false },
		{ href: 'https://t.me/hosytrungnguyen', label: `${t('blog')}`, isExternal: true },
		{ href: '/#projects', label: `${t('projects')}`, isExternal: false },
		{ href: '/#contact', label: `${t('contact')}`, isExternal: false },
	];
	const openSupportModal = () => setSupportModalOpen(true);


	const supportButton = (
		<button className="hover:text-accent transition-colors duration-300 cursor-pointer"
				onClick={openSupportModal}>
			{t('support')}
		</button>
	);
	const supportDropdownButton = (
		<button
			className="text-left px-4 py-2 hover:bg-primary/10 transition-colors flex flex-row items-center space-x-1 text-foreground/90"
			onClick={openSupportModal}>
			{t('support')} <HeartIcon className="w-4 h-4 ml-1 text-red-500"/>
		</button>
	);

	return (
		<>
			<SupportModal isOpen={supportModalOpen} onClose={() => setSupportModalOpen(false)}/>

			<header
				className="fixed top-0 left-0 px-4 xl-wide:top-4 md:left-1/2 md:-translate-x-1/2 w-full xl-wide:container z-50 print:hidden surface-glass rounded-none xl-wide:rounded-xl flex justify-between items-center h-[64px]">
				<div className="flex items-center space-x-4">
					<Link href="/"
						  className="text-xl flex flex-row items-center space-x-2 text-foreground/90 hover:text-primary transition-colors duration-300">
						<Logo className="transition-transform sm:transform hover:-rotate-6 flex-shrink-0" width={32} height={32}/>

						<div className="flex flex-col">
							<small className="text-sm">Hồ Sử Trung Nguyên</small>
							<small className="text-xs text-muted-foreground">
								Web Developer
							</small>
						</div>
					</Link>

				</div>

				<nav className="space-x-4 text-md font-medium text-foreground/80 hidden md:flex">
					<NavLinks className="hover:text-primary transition-colors duration-300"/>
					{supportButton}
				</nav>

				<div className="flex items-center space-x-2 md:space-x-4">
					<CVDownloader className="hidden md:flex"/>
					<ThemeSwitcher/>
					<MobileDropdown/>
				</div>
			</header>
			<div className="h-16 xl-wide:h-20"></div>
		</>

	);

	function NavLinks({ className, withDividers = false }: { className?: string, withDividers?: boolean }) {
		return (
			<>
				{navLinks.map(({ href, label, isExternal }) => {
					const dividerClass = 'border-b border-border/60';

					const component = isExternal ? (
						<a href={href} className={cn(
							className, {
								[dividerClass]: withDividers,
							})
						} target="_blank" rel="noopener noreferrer" key={label}>
							{label}
						</a>
					) : (
						<Link href={href} className={cn(
							className, {
								[dividerClass]: withDividers,
							})
						} key={label}>
							{label}
						</Link>
					);

					return component;
				})}
			</>
		);
	}

	function MobileDropdown() {
		return (
			<div className="md:hidden relative">
				<details className="group">
					<summary
						role="button"
						aria-label="Open menu"
						className="marker:hidden hover:text-primary transition-colors duration-300 cursor-pointer list-none">
						<span>
							<Bars3Icon className="w-6 h-6 text-foreground"/>
						</span>
					</summary>
					<div
						className="absolute right-0 mt-2 w-36 rounded-md shadow-lg z-50 flex flex-col text-sm text-foreground/90 surface-card">
						<NavLinks className="px-4 py-2 hover:bg-primary/10 transition-colors"/>
						{supportDropdownButton}
					</div>
				</details>
			</div>
		);
	}
}
