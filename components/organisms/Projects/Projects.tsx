"use client";

import { JSX } from "react";
import Loader from "@/components/atoms/Loader";
import MarqueeProjects from "./MarqueeProjects";
import { LinkIcon } from "@heroicons/react/24/solid";
import { cn } from "@/utils";
import GithubActivity from "../../molecules/GithubActivity";
import { useQuery } from "@tanstack/react-query";
import GridProjects from "./GridProjects";
import { useTranslations } from "next-intl";
import { projectsData } from "@/data/projects";
import { useLocale } from "next-intl";

interface ProjectsProps {
	type: "marquee" | "grid";
	background: boolean;
}

export default function Projects({ type, background }: ProjectsProps): JSX.Element {
	const locale = useLocale() as 'vi' | 'en';
	
	const {
		isLoading: loading,
		error,
		data: projects,
	} = useQuery({
		queryKey: ["projects", locale],
		queryFn: async () => {
			// Use local data and transform it to match expected format
			const localProjects = projectsData.projects.map(project => {
				const localeData = project[locale];
				return {
					id: localeData.id,
					name: localeData.name,
					description: localeData.description,
					html_url: localeData.links?.repository || '#',
					homepage: localeData.links?.demo || localeData.links?.repository || '#',
					stargazers_count: 0, // Default value since we don't have this data
					language: localeData.technologies?.[0] || 'JavaScript',
					license: { spdx_id: 'MIT' },
					created_at: localeData.startDate + '-01', // Convert to date format
					owner: {
						login: 'HoSuTrungNguyen3105',
						avatar_url: 'https://github.com/HoSuTrungNguyen3105.png'
					}
				};
			});
			return localProjects;
		},
		staleTime: Infinity, // Data won't become stale
		cacheTime: Infinity, // Cache indefinitely
	});

	const t = useTranslations('home.sections.git');

	const isMarquee = type === "marquee";
	const Component = isMarquee ? MarqueeProjects : GridProjects;

	return (
		<>
			<div
				className={cn("flex flex-row justify-center w-full", {
					"surface-glass overflow-hidden": background,
					"bg-transparent dark:bg-transparent": !background,
				})}
			>
				{loading || error ? (
					<div className="h-[400px] w-full justify-center items-center flex">
						<Loader />
					</div>
				) : (
					<Component projects={projects} rows={3} />
				)}
			</div>

			<GithubActivity />

			<a
				href="https://github.com/HoSuTrungNguyen3105"
				className="flex items-center justify-center truncate mb-3 py-3 px-4 rounded-xl surface-card text-foreground"
			>
				<LinkIcon className="w-4 h-4 mr-2" />

				<span className="truncate text-lg font-regular">{t('button')}</span>
			</a>
		</>
	);
}
