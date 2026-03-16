'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'use-intl';
import { CROWDIN_PROJECT_URL, IS_DEV } from '@/utils/config';
import { cn } from '@/utils';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

type LocaleOption = {
	value: string;
	label: string;
};

const BASE_LOCALES: LocaleOption[] = [
	{ value: 'en', label: 'English'  },
	{ value: 'ru', label: 'Русский' },
];

const CROWDIN_LOCALE: LocaleOption = {
	value: 'ach',
	label: 'Translate with Crowdin',
};

const CROWDIN_LINK = CROWDIN_PROJECT_URL;
const HOVER_COLOR = 'hsl(var(--primary) / 0.08)';

type LanguageSwitcherProps = {
	className?: string;
};

export default function LanguageSwitcher({ className }: LanguageSwitcherProps = {}) {
	const router = useRouter();
	const locale = useLocale();
	const pathname = usePathname();
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const localeOptions = IS_DEV ? [...BASE_LOCALES, CROWDIN_LOCALE] : BASE_LOCALES;
	const activeLocale = localeOptions.find((option) => option.value === locale) ?? localeOptions[0];

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, []);

	const handleSelect = (value: string) => {
		if (value !== locale) {
			router.replace(pathname, { locale: value });
		}

		setIsOpen(false);
	};

	return (
		<div ref={containerRef} className={cn('relative w-full text-sm', className)}>
			<motion.button
				type="button"
				onClick={() => setIsOpen((prev) => !prev)}
				whileTap={{ scale: 0.97 }}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				className="flex w-full h-full items-center gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2 font-medium text-foreground/80 backdrop-blur transition hover:border-primary/40 hover:bg-background/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
			>
				<span>{activeLocale.label}</span>
				<motion.span
					className="ml-auto text-xs text-muted-foreground"
					animate={{ rotate: isOpen ? 180 : 0 }}
					transition={{ duration: 0.2, ease: 'easeOut' }}
					aria-hidden="true"
				>
					<ChevronDownIcon width={16} height={16} />
				</motion.span>
			</motion.button>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						key="language-menu"
						initial={{ opacity: 0, y: -8, scale: 0.96 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.96 }}
						transition={{ type: 'spring', stiffness: 260, damping: 20 }}
						className="absolute right-0 z-50 mt-2 w-full min-w-[12rem] overflow-hidden rounded-2xl border border-border/60 bg-card/90 shadow-2xl backdrop-blur-xl"
					>
						<ul role="listbox" aria-activedescendant={activeLocale.value}>
							{localeOptions.map((option) => {
								const isActive = option.value === locale;

								return (
									<motion.li
										key={option.value}
										layout
										initial={false}
										whileHover={{ backgroundColor: HOVER_COLOR }}
										className={`border-b border-border/40 last:border-none ${
											isActive ? 'bg-primary/10' : ''
										}`}
									>
										<button
											type="button"
											role="option"
											aria-selected={isActive}
											onClick={() => handleSelect(option.value)}
											className="flex w-full items-center gap-3 px-4 py-3 text-left text-foreground/90 transition focus:outline-none"
										>
											<span className="flex-1">{option.label}</span>
											{isActive && (
												<motion.span
													layout
													initial={{ opacity: 0, scale: 0.6 }}
													animate={{ opacity: 1, scale: 1 }}
													className="text-xs font-semibold uppercase text-primary"
												>
													Active
												</motion.span>
											)}
										</button>
									</motion.li>
								);
							})}
						</ul>

						<div
							className="border-t border-border/40 bg-background/70 px-4 py-2 text-xs text-muted-foreground">
							<a
								href={CROWDIN_LINK}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 font-medium text-primary transition hover:text-accent"
							>
								<span>Contribute on Crowdin</span>
							</a>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
