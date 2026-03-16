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

interface ProjectsProps {
	type: "marquee" | "grid";
	background: boolean;
}

export default function Projects({ type, background }: ProjectsProps): JSX.Element {
	const {
		isLoading: loading,
		error,
		data: projects,
	} = useQuery({
		queryKey: ["projects"],
		queryFn: async () => {
			const response = await fetch(
				"https://raw.githubusercontent.com/hosytrungnguyen/personal-cv-website/refs/heads/master/assets/projects.json",
			);
			if (!response.ok) {
				throw new Error("Failed to fetch projects");
			}
			return response.json();
		},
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
				href="https://github.com/hosytrungnguyen"
				className="flex items-center justify-center truncate mb-3 py-3 px-4 rounded-xl surface-card text-foreground"
			>
				<LinkIcon className="w-4 h-4 mr-2" />

				<span className="truncate text-lg font-regular">{t('button')}</span>
			</a>
		</>
	);
}
