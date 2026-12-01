import React, { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { VideoLesson } from "../data/mediaAndLabs";

interface VideoTheaterProps {
  lesson: VideoLesson;
}

export const VideoTheater: React.FC<VideoTheaterProps> = ({ lesson }) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [startSeconds, setStartSeconds] = useState<number>(0);

  const handleLoadAt = (seconds: number) => {
    setStartSeconds(seconds);
    setIsLoaded(true);
  };

  const embedUrl = `https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?start=${startSeconds}&autoplay=1&rel=0`;

  return (
    <section className="lab-panel" aria-labelledby={`video-title-${lesson.id}`}>
      <div className="lab-header">
        <div>
          <span className="mono-label mono-label-accent">{lesson.moduleTag} // Click-to-Load Video</span>
          <h2 id={`video-title-${lesson.id}`}>{lesson.title}</h2>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.9rem", color: "var(--text-muted)" }}>
            {lesson.creator} &bull; {lesson.duration}
          </p>
        </div>
        <a
          href={lesson.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
        >
          Open on YouTube <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div className="video-grid">
        <div className="video-frame-wrap">
          {isLoaded ? (
            <iframe
              key={startSeconds}
              className="video-iframe"
              src={embedUrl}
              title={lesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="video-facade">
              <div className="video-facade-grid" aria-hidden="true" />
              <div className="video-facade-inner">
                <span className="mono-label" style={{ color: "var(--theme-highlight)" }}>
                  PRIVACY-ENHANCED EMBED &bull; ZERO TRACKING UNTIL PLAY
                </span>
                <h3>{lesson.title}</h3>
                <p>{lesson.summary}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleLoadAt(0)}
                >
                  <Play size={15} aria-hidden="true" /> Load &amp; Play Video
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="video-notes">
          <div>
            <span className="field-label">Jump to Key Chapter</span>
            <ul className="chapter-list">
              {lesson.chapters.map((ch) => (
                <li key={ch.timeLabel}>
                  <button
                    type="button"
                    className="chapter-btn"
                    onClick={() => handleLoadAt(ch.seconds)}
                  >
                    <span className="chapter-time">{ch.timeLabel}</span>
                    <span>{ch.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="offline-box">
            <span className="mono-label">Offline Key Takeaways (No Wi-Fi Needed)</span>
            <ul style={{ margin: "0.45rem 0 0", paddingLeft: "1.1rem", fontSize: "0.86rem" }}>
              {lesson.offlineTakeaways.map((point) => (
                <li key={point} style={{ marginBottom: "0.3rem" }}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};