import React, { useState } from "react";
import { ArrowUpRight, Film, Play } from "lucide-react";
import type { VideoLesson } from "../data/mediaAndLabs";

interface VideoTheaterProps {
  lesson?: VideoLesson;
  lessons?: VideoLesson[];
}

export const VideoTheater: React.FC<VideoTheaterProps> = ({ lesson, lessons }) => {
  const playlist = lessons && lessons.length > 0 ? lessons : lesson ? [lesson] : [];
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [startSeconds, setStartSeconds] = useState<number>(0);
  const [thumbFailed, setThumbFailed] = useState<Record<string, boolean>>({});

  if (playlist.length === 0) return null;
  const active = playlist[activeIdx] ?? playlist[0];

  const handleSelectLesson = (idx: number) => {
    setActiveIdx(idx);
    setIsLoaded(false);
    setStartSeconds(0);
  };

  const handleLoadAt = (seconds: number) => {
    setStartSeconds(seconds);
    setIsLoaded(true);
  };

  const thumbUrl = `https://i.ytimg.com/vi/${active.youtubeId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${active.youtubeId}?start=${startSeconds}&autoplay=1&rel=0`;

  return (
    <section className="editorial-section-block" aria-labelledby={`video-title-${active.id}`}>
      <div className="editorial-section-head">
        <div>
          <span className="kicker">
            <Film size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "5px" }} />
            {active.moduleTag}
          </span>
          <h2 id={`video-title-${active.id}`}>{active.title}</h2>
          <p className="subline">
            {active.creator} &bull; {active.duration}
          </p>
        </div>
        <a
          href={active.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
        >
          Watch on YouTube <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {playlist.length > 1 && (
        <div className="video-playlist-strip" role="group" aria-label="Choose Video Lesson">
          {playlist.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              aria-pressed={idx === activeIdx}
              className={`playlist-card ${idx === activeIdx ? "active" : ""}`}
              onClick={() => handleSelectLesson(idx)}
            >
              <div className="playlist-thumb-box">
                {!thumbFailed[vid.id] ? (
                  <img
                    src={`https://i.ytimg.com/vi/${vid.youtubeId}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    onError={() => setThumbFailed((prev) => ({ ...prev, [vid.id]: true }))}
                  />
                ) : (
                  <div className="thumb-fallback-mini">0{idx + 1}</div>
                )}
              </div>
              <div className="playlist-meta">
                <span className="playlist-num">
                  Lesson 0{idx + 1} &bull; {vid.duration}
                </span>
                <strong>{vid.title}</strong>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="video-grid">
        <div className="video-frame-wrap">
          {isLoaded ? (
            <iframe
              key={`${active.youtubeId}-${startSeconds}`}
              className="video-iframe"
              src={embedUrl}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="video-poster-btn"
              onClick={() => handleLoadAt(0)}
              aria-label={`Play video: ${active.title}`}
            >
              {!thumbFailed[active.id] && (
                <img
                  src={thumbUrl}
                  alt={`Video preview for ${active.title}`}
                  className="video-poster-img"
                  onError={() => setThumbFailed((prev) => ({ ...prev, [active.id]: true }))}
                />
              )}
              <div className="video-poster-scrim" />
              <div className="video-poster-content">
                <span className="play-circle" aria-hidden="true">
                  <Play size={26} fill="currentColor" />
                </span>
                <div>
                  <span className="poster-badge">
                    Click to load YouTube player (youtube-nocookie.com)
                  </span>
                  <h3>{active.title}</h3>
                  <p>{active.summary}</p>
                </div>
              </div>
            </button>
          )}
        </div>

        <div className="video-notes">
          <div>
            <span className="field-label">Jump to Chapter</span>
            <ul className="chapter-list">
              {active.chapters.map((ch) => (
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
            <span className="kicker">Key Takeaways (Works Offline)</span>
            <ul style={{ margin: "0.45rem 0 0", paddingLeft: "1.15rem", fontSize: "0.89rem" }}>
              {active.offlineTakeaways.map((point) => (
                <li key={point} style={{ marginBottom: "0.35rem" }}>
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