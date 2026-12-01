import React, { useState } from "react";
import { PHOTO_STORIES, type PhotoStory } from "../data/mediaAndLabs";

/** Crisp scientific plate rendered automatically if local JPG hasn't been dropped into public/images/ yet */
const FallbackPlate: React.FC<{ story: PhotoStory }> = ({ story }) => {
  switch (story.id) {
    case "protein":
      return (
        <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
          <rect width="320" height="180" fill="#0d2e30" />
          <path d="M 35 125 C 85 20, 145 165, 200 60 C 235 10, 270 140, 295 55" fill="none" stroke="#5ec2b7" strokeWidth="10" strokeLinecap="round" />
          <path d="M 35 125 C 85 20, 145 165, 200 60 C 235 10, 270 140, 295 55" fill="none" stroke="#f7f5ef" strokeWidth="2.5" strokeDasharray="6 6" />
          {[
            [68, 72],
            [142, 118],
            [200, 60],
            [260, 102]
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="9" fill="#d98218" stroke="#f7f5ef" strokeWidth="2" />
          ))}
        </svg>
      );
    case "climate":
      return (
        <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
          <rect width="320" height="180" fill="#102945" />
          {[32, 58, 84, 110].map((r, i) => (
            <ellipse
              key={r}
              cx="165"
              cy="92"
              rx={r * 1.15}
              ry={r * 0.65}
              fill="none"
              stroke={i === 0 ? "#f59e0b" : "#38bdf8"}
              strokeOpacity={0.85 - i * 0.16}
              strokeWidth={2.5 - i * 0.35}
              transform="rotate(-14 165 92)"
            />
          ))}
          <circle cx="165" cy="92" r="8" fill="#f7f5ef" />
        </svg>
      );
    case "robotics":
      return (
        <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
          <rect width="320" height="180" fill="#3b2114" />
          <path d="M 0 124 L 85 88 L 175 112 L 260 76 L 320 98 L 320 180 L 0 180 Z" fill="#8f4a28" />
          {/* Bounding box overlays like real rover vision */}
          <rect x="66" y="78" width="64" height="44" fill="none" stroke="#5eead4" strokeWidth="2" />
          <text x="70" y="73" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#5eead4">
            ROCK 0.94
          </text>
          <rect x="208" y="68" width="76" height="52" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <text x="212" y="63" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#fbbf24">
            SLOPE 14°
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true">
          <rect width="320" height="180" fill="#123026" />
          {Array.from({ length: 28 }).map((_, i) => {
            const h = 18 + Math.abs(Math.sin(i * 0.55) * 95) + (i % 4 === 0 ? 22 : 0);
            return (
              <rect
                key={i}
                x={18 + i * 10.2}
                y={152 - h}
                width="6"
                height={h}
                fill={h > 92 ? "#f59e0b" : "#34d399"}
              />
            );
          })}
        </svg>
      );
  }
};

export const EditorialGallery: React.FC = () => {
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  return (
    <section className="gallery-band" aria-labelledby="realworld-heading">
      <div className="gallery-inner">
        <div className="editorial-section-head">
          <div>
            <span className="kicker">Beyond Chatbots &bull; AI in Science &amp; Society</span>
            <h2 id="realworld-heading">Where Machine Learning Actually Works in the Field</h2>
          </div>
          <p className="subline" style={{ maxWidth: "42ch" }}>
            Chatbots are only one corner of modern AI. Across biology, climate science, robotics, and ecology, specialized models solve high-stakes pattern problems every day.
          </p>
        </div>

        <div className="photo-story-grid">
          {PHOTO_STORIES.map((story) => (
            <figure key={story.id} className="photo-story-card">
              <div className="photo-frame">
                {!imgFailed[story.id] ? (
                  <img
                    src={story.localImagePath}
                    alt={`${story.title} — ${story.domain}`}
                    loading="lazy"
                    onError={() => setImgFailed((prev) => ({ ...prev, [story.id]: true }))}
                  />
                ) : (
                  <FallbackPlate story={story} />
                )}
                <span className="photo-fig-tag">{story.figureNumber}</span>
              </div>
              <figcaption className="photo-story-body">
                <span className="kicker" style={{ color: story.accentHex }}>
                  {story.domain} &bull; {story.aiType}
                </span>
                <h3>{story.title}</h3>
                <p>{story.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};