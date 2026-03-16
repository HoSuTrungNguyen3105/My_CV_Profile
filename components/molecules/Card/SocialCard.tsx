'use client';
import { SocialLink } from '../../../interfaces';
import Image from 'next/image';

export default function SocialCard({
									   href,
									   alt,
									   icon,
									   name,
									   description,
								   }: SocialLink) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="rounded-2xl w-full h-[88px] overflow-x-hidden transition-colors p-4 items-center flex space-x-4 justify-between surface-card cursor-pointer"
		>
			<div className="overflow-x-hidden flex flex-col leading-relaxed space-y-2">
				<span className="font-medium text-foreground truncate">{name}</span>
				{description && <span className="text-muted-foreground text-sm">{description}</span>}
			</div>

			<div className="flex-shrink-0">
				<Image
					src={icon}
					alt={alt || name}
					className="w-9 h-9"
					width={36} height={36}
				/>
			</div>
		</a>
	);
}
