"use client";

import { useState } from "react";

const projects = [
  {
    id: "code",
    type: "Code / 01",
    title: "Software projects.",
    description: "Selected apps and websites.",
    detail: "I build considered digital experiences that make complex things feel simple — from portfolio sites to product interfaces.",
    tags: ["Next.js", "TypeScript", "Creative development"],
    codingProjects: [
      {
        type: "iOS app",
        title: "App Store launch",
        status: "Preparing for launch",
        description: "An app nearing its Apple App Store launch. Project details and preview coming soon.",
        className: "app-preview",
      },
      {
        type: "Website",
        title: "Auto body shop website",
        status: "Project details coming soon",
        description: "A website for auto body shops. Project details and preview coming soon.",
        className: "shop-preview",
      },
    ],
    className: "code-card",
  },
  {
    id: "film",
    type: "Film / 02",
    title: "Films.",
    description: "Short films, dance, and work behind the lens.",
    detail: "A growing collection of cinematic work shaped by curiosity, composition, and the small human moments that stay with us.",
    tags: ["Direction", "Editing", "Visual storytelling"],
    videoIds: ["xa6WG4Y45PA", "xP_Pu1DEZg0", "W9MDG2lr1zM"],
    className: "film-card",
  },
  {
    id: "three-d",
    type: "CAD / 03",
    title: "3D modeling.",
    description: "Designs from an ongoing 3D practice.",
    detail: "An evolving 3D practice: sculpting characters, exploring material and light, and building playful worlds from the ground up.",
    tags: ["Blender", "Modeling", "World building"],
    className: "three-d-card",
  },
];

export default function WorkSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProject = projects.find((project) => project.id === selectedId);

  const toggleProject = (id: string) => {
    setSelectedId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className="work shell" id="work">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => {
          const isSelected = project.id === selectedId;

          return (
            <button
              type="button"
              className={`project ${project.className}${isSelected ? " project-selected" : ""}`}
              id={project.id}
              key={project.type}
              aria-expanded={isSelected}
              aria-controls={`${project.id}-details`}
              onClick={() => toggleProject(project.id)}
            >
              <div className="project-art" aria-hidden="true">
                {project.className === "code-card" && <><i /><i /><i /></>}
                {project.className === "film-card" && <div className="film-sun" />}
                {project.className === "three-d-card" && <div className="cube"><i /><i /><i /></div>}
              </div>
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <span className="text-link">
                  {isSelected ? "Close collection" : "View collection"}
                  <svg className={`collection-caret${isSelected ? " caret-up" : ""}`} viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m3 5 5 5 5-5" />
                  </svg>
                </span>
              </div>
            </button>
          );
        })}
      </div>
      {selectedProject && (
        <section className={`detail-panel ${selectedProject.className}`} id={`${selectedProject.id}-details`} aria-label={`${selectedProject.type} details`}>
          <div className="detail-inner shell">
            {selectedProject.codingProjects && (
              <div className="detail-coding-projects">
                {selectedProject.codingProjects.map((project, index) => (
                  <article className="detail-coding-project" key={project.type}>
                    <div className={`detail-project-art ${project.className}`} aria-hidden="true">
                      <span>{project.type} preview</span>
                    </div>
                    <div className="detail-project-copy">
                      <p className="eyebrow">{project.type} / 0{index + 1}</p>
                      <h3>{project.title}</h3>
                      <p className="detail-project-status">{project.status}</p>
                      <p>{project.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
            {selectedProject.videoIds?.map((videoId, index) => (
              <div className="detail-video" key={videoId}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                  title={`Selected film ${index + 1} by Taqi Hossain`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
            <p className="eyebrow">{selectedProject.type}</p>
            <p className="detail-summary">{selectedProject.detail}</p>
            <div className="detail-meta">
              <p>Currently developing</p>
              <ul>{selectedProject.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </div>
        </section>
      )}
    </section>
  );
}
