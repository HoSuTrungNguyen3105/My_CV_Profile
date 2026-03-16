import { cn } from '@/utils';

type Props = {
	className?: string;
}

export default function Divider({ className }: Props) {
	return (
		<div className={cn('w-full h-[1px] bg-border/80 my-4', className)}/>
	);
}
