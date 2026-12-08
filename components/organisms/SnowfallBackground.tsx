'use client';
import { Snowfall } from 'react-snowfall';
import React, { useEffect, useState } from 'react';
import { useSnowfallEnabled } from '@/hooks/useSnowfallEnabled';
import { useTheme } from 'next-themes';
import { useMounted } from '@/hooks/useMounted';

export default function SnowfallBackground() {
	const enabled = useSnowfallEnabled();
	const { resolvedTheme } = useTheme();
	const mounted = useMounted();
	// Performance: start the snowfall only after the first paint settles,
	// pause it while the tab is hidden, and skip it entirely for users who
	// prefer reduced motion. A full-screen animated canvas running from the
	// first frame was the main cause of the initial jank and scroll lag.
	const [active, setActive] = useState(false);

	useEffect(() => {
		if (!enabled) {
			setActive(false);
			return;
		}

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setActive(false);
			return;
		}

		let cancelled = false;
		const startTimer = window.setTimeout(() => {
			if (!cancelled && !document.hidden) {
				setActive(true);
			}
		}, 1500);

		const onVisibilityChange = () => {
			setActive(!document.hidden);
		};
		document.addEventListener('visibilitychange', onVisibilityChange);

		return () => {
			cancelled = true;
			window.clearTimeout(startTimer);
			document.removeEventListener('visibilitychange', onVisibilityChange);
		};
	}, [enabled]);

	if (!enabled || !mounted || !active) {
		return null;
	}

	const color =
		resolvedTheme === 'dark' ? 'rgba(148, 167, 200, 0.35)' : 'rgba(200, 220, 245, 0.75)';

	return (
		<Snowfall
			style={{
				position: 'fixed',
				width: '100vw',
				height: '100vh',
				pointerEvents: 'none',
			}}
			color={color}
			snowflakeCount={14} // Reduced from 25: fewer flakes, same look, much cheaper to animate
			speed={[0.5, 1.5]} // Add speed control
			wind={[-0.5, 0.5]} // Add wind effect
		/>
	);
}
