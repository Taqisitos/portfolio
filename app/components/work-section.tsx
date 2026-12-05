"use client";

import { Fragment, useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: "code",
    type: "Code / 01",
    title: "Software projects.",
    description: "Selected apps and websites.",
    codingProjects: [
      {
        type: "iOS app",
        title: "Stopwatch Clicker",
        status: "Available on the App Store",
        description: "A stopwatch you can start and stop with a physical press of your device's volume button — built for moments when the screen should stay out of the way.",
        href: "https://apps.apple.com/us/app/stopwatch-clicker/id6746083229",
        linkLabel: "View on the App Store",
        screenshots: [
          { src: "/images/stopwatch-clicker/homescreen.png", alt: "Stopwatch Clicker home screen", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/HomeCountdownScreen.png", alt: "Stopwatch Clicker countdown screen", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/OnYourMarkScreen.png", alt: "Stopwatch Clicker on your mark screen", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/RunningScreen.png", alt: "Stopwatch Clicker running stopwatch", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/LongPressScreen.png", alt: "Stopwatch Clicker long press control", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/SettingsScreen.png", alt: "Stopwatch Clicker settings", width: 1179, height: 2556 },
          { src: "/images/stopwatch-clicker/HowToScreen.png", alt: "Stopwatch Clicker how-to screen", width: 1179, height: 2556 },
        ],
        className: "app-preview",
      },
      {
        type: "Website",
        title: "Impact Bridge",
        status: "Live product · Dashboard access required",
        description: "A lead-consolidation platform for collision-repair shops, currently used by a Houston personal-injury firm to route vehicle-collision leads to a Houston body shop.",
        href: "https://impact-bridge-pi.vercel.app/",
        linkLabel: "Visit live site",
        demoVideo: "/images/impact-bridge/ImpactBridgeDemoVideo.mp4",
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
    videoIds: ["xa6WG4Y45PA", "xP_Pu1DEZg0", "W9MDG2lr1zM"],
    className: "film-card",
  },
  {
    id: "three-d",
    type: "CAD / 03",
    title: "3D modeling.",
    description: "Designs from an ongoing 3D practice.",
    className: "three-d-card",
  },
];

export default function WorkSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setSelectedId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className="work shell" id="work">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
      </div>
      <div className={`project-grid${selectedId ? " has-selection" : ""}`}>
        {projects.map((project) => {
          const isSelected = project.id === selectedId;

          return (
            <Fragment key={project.type}>
              <button
                type="button"
                className={`project ${project.className}${isSelected ? " project-selected" : ""}`}
                id={project.id}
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
              {isSelected && (
                <section className={`detail-panel ${project.className}`} id={`${project.id}-details`} aria-label={`${project.type} details`}>
                  <div className="detail-inner shell">
                    {project.codingProjects && (
                      <div className="detail-coding-projects">
                        {project.codingProjects.map((codingProject, index) => (
                          <article className="detail-coding-project" key={codingProject.type}>
                            {codingProject.demoVideo ? (
                              <div className="product-demo-video">
                                <video autoPlay loop muted controls playsInline preload="metadata">
                                  <source src={codingProject.demoVideo} type="video/mp4" />
                                  Your browser does not support this video format.
                                </video>
                              </div>
                            ) : codingProject.screenshots ? (
                              <div className="app-showcase">
                                <div className="app-showcase-hero">
                                  <Image
                                    src={codingProject.screenshots[0].src}
                                    alt={codingProject.screenshots[0].alt}
                                    width={codingProject.screenshots[0].width}
                                    height={codingProject.screenshots[0].height}
                                    sizes="(max-width: 760px) 220px, 260px"
                                    priority={isSelected}
                                  />
                                </div>
                                <div className="app-screenshot-gallery" aria-label={`${codingProject.title} screenshots`}>
                                  {codingProject.screenshots.map((screenshot) => (
                                    <Image
                                      className="app-screenshot"
                                      src={screenshot.src}
                                      alt={screenshot.alt}
                                      width={screenshot.width}
                                      height={screenshot.height}
                                      sizes="150px"
                                      key={screenshot.src}
                                    />
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div className={`detail-project-art ${codingProject.className}`} aria-hidden="true">
                                <span>{codingProject.type} preview</span>
                              </div>
                            )}
                            <div className="detail-project-copy">
                              <p className="eyebrow">{codingProject.type} / 0{index + 1}</p>
                              <h3>{codingProject.title}</h3>
                              <p className="detail-project-status">{codingProject.status}</p>
                              <p>{codingProject.description}</p>
                              <a className="project-action" href={codingProject.href} target="_blank" rel="noreferrer">
                                {codingProject.linkLabel}
                              </a>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                    {project.videoIds?.map((videoId, index) => (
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
                    {project.id === "three-d" && <p className="coming-soon">Coming soon.</p>}
                  </div>
                </section>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
