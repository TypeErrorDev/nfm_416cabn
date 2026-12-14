"use client";

import { useState } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/route-overview.png",
    alt: "Overall route map for the Norwegian Foot March along the San Luis Rey Riverwalk Bike Path",
    title: "Revised route sequence",
    description: "Mance Buchanon Park → O'Side Rock Garden turnaround → Easternmost Bike Trail point turnaround → Mance Buchanon Park",
    width: 1600,
    height: 1000,
  },
  {
    src: "/route-start.png",
    alt: "Start location at Mance Buchanon Park Playground",
    title: "Starting Point",
    description: "Mance Buchanon Park Playground",
    width: 1200,
    height: 900,
  },
  {
    src: "/route-turnaround-1.png",
    alt: "Turnaround Point 1 at O'Side Rock Garden traffic circle",
    title: "Turnaround Point 1",
    description: "At the fork, stay left toward N. Cleveland Street. Turn right onto Surfrider Way, then right onto The Strand N and Breakwater Way. Turn left onto Pacifica Street, then rejoin the bike trail.",
    width: 1200,
    height: 900,
  },
  {
    src: "/route-turnaround-2.png",
    alt: "Turnaround Point 2 at the easternmost bike trail point",
    title: "Turnaround Point 2",
    description: "Easternmost Bike Trail Point",
    width: 1200,
    height: 900,
  },
  {
    src: "/route-finish.png",
    alt: "Finish line at Mance Buchanon Park Playground",
    title: "Finish Line",
    description: "Mance Buchanon Park Playground",
    width: 1200,
    height: 900,
  },
];

export default function RouteCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const activeSlide = slides[activeIndex];

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  return (
    <div className="route-carousel" aria-label="Route map carousel">
      <div className="route-carousel-stage">
        <button
          className="route-carousel-image-button"
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label={`Enlarge image: ${activeSlide.title}`}
        >
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={activeSlide.width}
            height={activeSlide.height}
            priority={activeIndex === 0}
            sizes="(max-width: 900px) 100vw, 900px"
          />
          <span className="route-carousel-zoom-hint">Click image to enlarge</span>
        </button>
        <button className="route-carousel-arrow route-carousel-previous" type="button" onClick={showPrevious} aria-label="Previous route image">‹</button>
        <button className="route-carousel-arrow route-carousel-next" type="button" onClick={showNext} aria-label="Next route image">›</button>
      </div>

      <div className="route-carousel-caption" aria-live="polite">
        <div>
          <strong>{activeSlide.title}</strong>
          <span>{activeSlide.description}</span>
        </div>
        <span className="route-carousel-count">{activeIndex + 1} / {slides.length}</span>
      </div>

      <div className="route-carousel-controls">
        <div className="route-carousel-dots" aria-label="Choose route image">
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
        <div className="route-carousel-actions">
          <button type="button" onClick={showPrevious}>Previous</button>
          <button type="button" onClick={showNext}>Next</button>
        </div>
      </div>

      {isExpanded && (
        <div className="route-image-lightbox" role="dialog" aria-modal="true" aria-label={activeSlide.title} onClick={() => setIsExpanded(false)}>
          <button className="route-image-lightbox-close" type="button" onClick={() => setIsExpanded(false)} aria-label="Close enlarged image">×</button>
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={activeSlide.width}
            height={activeSlide.height}
            sizes="95vw"
            onClick={(event) => event.stopPropagation()}
          />
          <p>{activeSlide.title} — {activeSlide.description}</p>
        </div>
      )}

      <p className="route-gallery-note">Use the event-day instructions and volunteer direction at checkpoints. Map images are provided as visual references and do not replace the safety briefing.</p>
    </div>
  );
}
