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
    <Link href={`/projects/${slug}`} className="ac-plate h-full">
      <article
        className={`grid h-full grid-cols-1 gap-2 ${img ? "md:grid-cols-2" : ""}`}
      >
        <div className="flex flex-col justify-between gap-4 p-6">
          <div className="flex flex-col gap-2">
            <h3 className="t-item">{title}</h3>
            <p className="line-clamp-3 text-[.94rem] leading-6 text-ink-2">
              {description}
            </p>
          </div>
          <p className="t-date">{date}</p>
        </div>
        {img && (
          <Image
            src={img}
            width={200}
            height={200}
            alt={`${title} project image`}
            className="row-start-1 h-full w-full object-cover md:col-start-2 md:col-end-3 md:row-auto"
          />
        )}
      </article>
    </Link>
  );
}
