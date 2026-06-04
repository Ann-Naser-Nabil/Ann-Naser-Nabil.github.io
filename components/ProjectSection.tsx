import React from "react";
import ProjectCard from "./ProjectCard";
import { formatDate, getProjects } from "@/app/projects/utils";

interface ProjectSectionProps {
  limit?: number;
}

export default function ProjectSection({ limit }: ProjectSectionProps) {
  const projects = getProjects().sort((a, b) => {
    return new Date(b.metadata.date || '').getTime() - new Date(a.metadata.date || '').getTime();
  });
  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {visibleProjects.map((project) => (
        <ProjectCard
          key={project.slug}
          title={project.metadata.title || ''}
          description={project.metadata.description || ''}
          date={formatDate(project.metadata.date || '')}
          img={project.metadata.image || ''}
          slug={project.slug}
        />
      ))}
    </div>
  );
}
