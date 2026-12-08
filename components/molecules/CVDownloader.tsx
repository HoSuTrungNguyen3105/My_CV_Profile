'use client';
import { cn } from '@/utils';
import { DownloadIcon } from 'lucide-react';
import { useTranslations } from "next-intl";

type Props = {
	className?: string;
}

// The CV file lives in the codebase at public/files/Ho_Su_Trung_Nguyen_CV.pdf
// (served at /files/Ho_Su_Trung_Nguyen_CV.pdf). Replace that file to update the download.
const CV_FILE_URL = '/files/Ho_Su_Trung_Nguyen_CV.pdf';

export default function CVDownloader({ className }: Props) {
	const t = useTranslations('navigation')

	return (
		<a
			href={CV_FILE_URL}
			download="Ho_Su_Trung_Nguyen_CV.pdf"
			className={cn('print:hidden space-x-1 flex items-center justify-center px-4 h-6 rounded-xl surface-pill hover:border-primary/40 hover:bg-background/80 select-none cursor-pointer duration-200', className)}
			aria-label="Download CV"
		>
			<DownloadIcon width={14}/>

			<span
				className={cn(
					`truncate text-sm inline animate-gradient text-foreground`,
				)}
			>
				  {t('downloadCv')}
				</span>
		</a>
	);
}
