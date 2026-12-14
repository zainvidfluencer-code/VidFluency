"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { publicAsset } from "@/lib/public-asset";

export const creatorVideoSlots = [
  {
    id: "alexa-adobe",
    label: "01 / EN",
    src: "/videos/alexa-adobe.mp4",
    poster: "/videos/posters/alexa-adobe.svg",
    creatorName: "Alexa",
    style: "slot-a",
    available: true,
  },
  {
    id: "barbie-mathgpt",
    label: "02 / EN",
    src: "/videos/barbie-mathgpt.mp4",
    poster: "/videos/posters/barbie-mathgpt.svg",
    creatorName: "Barbie",
    style: "slot-b",
    available: true,
  },
  {
    id: "lizzy-frezyderm",
    label: "03 / FR - DE",
    src: "/videos/lizzy-frezyderm.mp4",
    poster: "/videos/posters/lizzy-frezyderm.svg",
    creatorName: "Lizzy",
    style: "slot-c",
    available: true,
  },
] as const;

type CreatorVideoSlot = (typeof creatorVideoSlots)[number];

function CreatorVideo({
  slot,
  isMuted,
  onActivateSound,
  onMute,
}: {
  slot: CreatorVideoSlot;
  isMuted: boolean;
  onActivateSound: () => void;
  onMute: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const lastNonZeroVolumeRef = useRef(0.65);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const [hasError, setHasError] = useState(!slot.available);
  const [hasPosterError, setHasPosterError] = useState(false);
  const [volume, setVolume] = useState(0);

  const audioMuted = isMuted || volume === 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = volume;
    video.muted = audioMuted;
  }, [audioMuted, volume]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;
    const card = video.closest(".video-slot");
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.15 && !userPausedRef.current;
        setShouldAutoplay(shouldPlay);
      },
      { threshold: [0, 0.15] },
    );

    const rect = card.getBoundingClientRect();
    const visibleWidth = Math.max(0, Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0));
    const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
    const visibleRatio = (visibleWidth * visibleHeight) / (rect.width * rect.height);
    setShouldAutoplay(
      document.visibilityState === "visible" && visibleRatio >= 0.15 && !userPausedRef.current,
    );
    observer.observe(card);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [hasError]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (shouldAutoplay && !userPausedRef.current) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [hasError, shouldAutoplay]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused) {
      userPausedRef.current = false;
      setShouldAutoplay(true);
      void video.play().catch(() => undefined);
    } else {
      userPausedRef.current = true;
      setShouldAutoplay(false);
      video.pause();
    }
  }

  function updateVolume(nextVolume: number) {
    const clampedVolume = Math.min(1, Math.max(0, nextVolume));
    setVolume(clampedVolume);

    if (clampedVolume > 0) {
      lastNonZeroVolumeRef.current = clampedVolume;
      onActivateSound();
    } else {
      onMute();
    }
  }

  function toggleMute() {
    if (audioMuted) {
      updateVolume(volume > 0 ? volume : lastNonZeroVolumeRef.current);
      return;
    }

    onMute();
  }

  function handleVideoError() {
    setHasError(true);
    onMute();
  }

  return (
    <div
      className={`video-slot ${slot.style}`}
      style={{ aspectRatio: "9 / 16" }}
      role="group"
      aria-label={`${slot.label} creator video by ${slot.creatorName}`}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest(".video-controls")) return;
        togglePlayback();
      }}
    >
      {slot.available && (
        <video
          ref={videoRef}
          className="video-media"
          src={publicAsset(slot.src)}
          poster={publicAsset(slot.poster)}
          muted={audioMuted}
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-label={`${slot.label} creator video by ${slot.creatorName}`}
          onError={handleVideoError}
        />
      )}

      {hasError && (
        <div className="video-fallback">
          {!hasPosterError && (
            <Image
              src={publicAsset(slot.poster)}
              alt=""
              fill
              sizes="(max-width: 720px) 28vw, 16vw"
              unoptimized
              onError={() => setHasPosterError(true)}
            />
          )}
          <span className="video-fallback-label">Clip coming soon</span>
        </div>
      )}

      <div className="video-controls" onClick={(event) => event.stopPropagation()}>
        <button
          className="video-volume-button"
          type="button"
          aria-label={audioMuted ? `Unmute ${slot.creatorName} video` : `Mute ${slot.creatorName} video`}
          aria-pressed={!audioMuted}
          disabled={hasError}
          onClick={toggleMute}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9v6h4l5 4V5L7 9H3z" />
            {audioMuted ? (
              <path d="m16 9 5 6m0-6-5 6" className="volume-icon-stroke" />
            ) : volume < 0.5 ? (
              <path d="M16 9.5a4.5 4.5 0 0 1 0 5" className="volume-icon-stroke" />
            ) : (
              <>
                <path d="M16 9.5a4.5 4.5 0 0 1 0 5" className="volume-icon-stroke" />
                <path d="M18.5 7a8 8 0 0 1 0 10" className="volume-icon-stroke" />
              </>
            )}
          </svg>
        </button>
        <span className="video-volume-slider-wrap">
          <input
            className="video-volume-slider"
            type="range"
            min="0"
            max="100"
            step="1"
            value={Math.round(volume * 100)}
            aria-label={`${slot.creatorName} video volume`}
            aria-valuetext={audioMuted ? "Muted" : `${Math.round(volume * 100)} percent`}
            disabled={hasError}
            onChange={(event) => updateVolume(Number(event.currentTarget.value) / 100)}
          />
        </span>
      </div>
    </div>
  );
}

export function CreatorVideoWall() {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <>
      {creatorVideoSlots.map((slot) => (
        <CreatorVideo
          key={slot.id}
          slot={slot}
          isMuted={activeVideoId !== slot.id}
          onActivateSound={() => setActiveVideoId(slot.id)}
          onMute={() => setActiveVideoId((current) => (current === slot.id ? null : current))}
        />
      ))}
    </>
  );
}
