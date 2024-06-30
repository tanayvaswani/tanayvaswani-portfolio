"use client";

import React from "react";
import { ExternalLink, GithubIcon, YoutubeIcon } from "lucide-react";
import { DM_Mono } from "next/font/google";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { projectData } from "./project-content";

type ProjectCardProps = projectData;

const dm = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
});

const ProjectCard = ({ title, description, tags, link }: ProjectCardProps) => {
  return (
    <div className="w-full py-3 px-4 border rounded-lg tracking-tight">
      <section className="w-full flex flex-col items-start justify-center">
        <div className="flex flex-col items-start justify-center">
          <h3 className="font-semibold text-zinc-300 flex items-center justify-between w-full">
            <div className={cn("flex items-center text-lg")}>{title}</div>

            <div className="flex items-center gap-4 ml-4">
              <Link
                href={link.github}
                className="text-emerald-600 hover:text-emerald-700 transition-all"
              >
                <GithubIcon className="h-5 w-5" />
              </Link>

              {link.youtube && (
                <Link
                  href={link.youtube}
                  className="text-red-600 hover:text-red-700 transition-all"
                >
                  <YoutubeIcon className="h-5 w-5" />
                </Link>
              )}

              {link.live && (
                <Link
                  href={link.live}
                  className="text-blue-500 hover:text-blue-700 transition-all"
                >
                  <ExternalLink className="h-5 w-5" />
                </Link>
              )}
            </div>
          </h3>

          <p
            className={cn(
              "my-2 text-zinc-400 text-sm md:text-base text-justify",
              dm.className
            )}
          >
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-start gap-1 text-xs pt-2">
          {tags?.map((tag, index) => (
            <div
              className={cn(
                "bg-blue-400/80 text-black shadow-sm shadow-blue-600/15 px-2 py-1 rounded-md",
                dm.className
              )}
              key={index}
            >
              {tag}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectCard;
