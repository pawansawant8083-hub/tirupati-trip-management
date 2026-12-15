"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Lang } from "@/lib/i18n";
import type { AudioTrack } from "@/db/schema";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastItem {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  toast: (message: string, type?: "success" | "error" | "info") => void;
  // Audio player state
  playlist: AudioTrack[];
  setPlaylist: (tracks: AudioTrack[]) => void;
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playTrack: (track: AudioTrack, fullList?: AudioTrack[]) => void;
  togglePlayPause: () => void;
  playNext: () => void;
  playPrev: () => void;
  seekTo: (sec: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  closePlayer: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("mr");
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playlist, setPlaylist] = useState<AudioTrack[]>([]);
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("tby_lang");
        if (saved === "mr" || saved === "en") setLangState(saved);
      } catch {
        // ignore storage issues
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("tby_lang", l);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "mr" ? "en" : "mr");
  }, [lang, setLang]);

  const toast = useCallback((message: string, type: "success" | "error" | "info" = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const recordPlay = useCallback(async (trackId: number) => {
    try {
      await fetch(`/api/audio/${trackId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "play" }),
      });
    } catch {
      // silent
    }
  }, []);

  const playTrack = useCallback(
    (track: AudioTrack, fullList?: AudioTrack[]) => {
      if (fullList && fullList.length > 0) setPlaylist(fullList);
      const isSame = currentTrack?.id === track.id;
      setCurrentTrack(track);
      const audio = audioRef.current;
      if (!audio) return;
      if (isSame && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
        return;
      }
      if (!isSame) {
        audio.src = track.audioUrl;
        audio.currentTime = 0;
        recordPlay(track.id);
      }
      audio.volume = isMuted ? 0 : volume;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          toast("ऑडिओ प्ले करण्यासाठी पुन्हा प्रयत्न करा", "error");
          setIsPlaying(false);
        });
    },
    [currentTrack, isMuted, volume, recordPlay, toast]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack]);

  const playNext = useCallback(() => {
    if (!currentTrack || playlist.length === 0) return;
    const idx = playlist.findIndex((t) => t.id === currentTrack.id);
    const next = playlist[(idx + 1) % playlist.length];
    if (next) playTrack(next);
  }, [currentTrack, playlist, playTrack]);

  const playPrev = useCallback(() => {
    if (!currentTrack || playlist.length === 0) return;
    const idx = playlist.findIndex((t) => t.id === currentTrack.id);
    const prev = playlist[(idx - 1 + playlist.length) % playlist.length];
    if (prev) playTrack(prev);
  }, [currentTrack, playlist, playTrack]);

  const seekTo = useCallback((sec: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(sec)) return;
    audio.currentTime = sec;
    setCurrentTime(sec);
  }, []);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    setIsMuted(clamped === 0);
    if (audioRef.current) audioRef.current.volume = clamped;
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) audioRef.current.volume = next ? 0 : volume;
      return next;
    });
  }, [volume]);

  const closePlayer = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTrack(null);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        toast,
        playlist,
        setPlaylist,
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        playTrack,
        togglePlayPause,
        playNext,
        playPrev,
        seekTo,
        setVolume,
        toggleMute,
        closePlayer,
      }}
    >
      {children}

      {/* Hidden global audio element synced across all routes */}
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => playNext()}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Notification Toasts */}
      <div className="no-print fixed bottom-24 right-4 z-[80] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border bg-white/95 backdrop-blur px-4 py-3 text-sm font-medium shadow-lg transition-all"
            style={{
              borderColor:
                t.type === "success" ? "#BBF7D0" : t.type === "error" ? "#FECACA" : "#EFE4D2",
              color:
                t.type === "success" ? "#166534" : t.type === "error" ? "#991B1B" : "#231810",
            }}
          >
            {t.type === "success" && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />}
            {t.type === "error" && <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />}
            {t.type === "info" && <Info className="w-4 h-4 shrink-0 text-saffron" />}
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              className="opacity-60 hover:opacity-100"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}
