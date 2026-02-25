"use client";

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
}

export function VideoPlayer({ src, poster, className }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className={cn("group relative overflow-hidden rounded-[var(--radius-lg)]", className)}>
      <video
        ref={videoRef}
        poster={poster}
        className="h-full w-full object-cover"
        onEnded={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>

      <button
        onClick={togglePlay}
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-anthracite/20 transition-opacity duration-[var(--duration-fast)]",
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        )}
        aria-label={playing ? "Mettre en pause" : "Lire la vidéo"}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ceramic/90 shadow-lg transition-transform duration-[var(--duration-fast)] hover:scale-[1.05]">
          {playing ? (
            <Pause size={24} className="text-anthracite" />
          ) : (
            <Play size={24} className="ml-1 text-anthracite" />
          )}
        </div>
      </button>
    </div>
  );
}
