import React from "react";
import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  date: string;
  img?: string;
  slug: string;
  id?: string;
}

export default function ProjectCard({
  title,
  description,
  date,
  img,
  slug,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="">
      <article
        className={`grid h-full grid-cols-1 gap-2 overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-800 dark:hover:border-neutral-500 ${
          img ? 'md:grid-cols-2' : ''
        }`}
      >
        <div className="flex flex-col justify-between p-5">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{title}</h3>
            <p className="line-clamp-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
              {description}
            </p>
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
            {date}
          </p>
        </div>
        {img && (
          <Image
            src={img}
            width={200}
            height={200}
            alt={`${title} project image`}
            className="w-full h-full object-cover row-start-1 md:row-auto md:col-start-2 md:col-end-3"
          />
        )}
      </article>
    </Link>
  );
}
