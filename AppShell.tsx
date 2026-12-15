"use client";

import React, { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  IndianRupee,
  Wallet,
  ReceiptText,
  Images,
  Users,
  Music2,
  CalendarDays,
  Settings,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  Globe2,
  PhoneCall,
} from "lucide-react";
import { TirupatiEmblem } from "@/components/TirupatiEmblem";
import { useApp } from "@/components/AppProviders";
import { UI_TEXT } from "@/lib/i18n";
import { cn, formatTime } from "@/lib/utils";
import { TripSettingsModal } from "@/components/TripSettingsModal";

const NAV_ITEMS = [
  { href: "/", key: "overview" as const, icon: LayoutDashboard },
  { href: "/deposits", key: "deposits" as const, icon: IndianRupee },
  { href: "/expenses", key: "expenses" as const, icon: Wallet },
  { href: "/receipts", key: "receipts" as const, icon: ReceiptText },
  { href: "/gallery", key: "gallery" as const, icon: Images },
  { href: "/members", key: "members" as const, icon: Users },
  { href: "/audio", key: "audio" as const, icon: Music2 },
  { href: "/itinerary", key: "itinerary" as const, icon: CalendarDays },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    isMuted,
    togglePlayPause,
    playNext,
    playPrev,
    seekTo,
    toggleMute,
    closePlayer,
  } = useApp();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      {/* Top Sacred Navigation Shell */}
      <header className="no-print sticky top-0 z-40 border-b border-sandstone/90 bg-[#FCFAF6]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            {/* Brand Lockup */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <TirupatiEmblem className="w-9 h-9 transition-transform group-hover:scale-105" />
              <div className="leading-tight">
                <p className="text-[10px] font-semibold tracking-wider text-gold uppercase">
                  {UI_TEXT.invocation[lang]}
                </p>
                <p className="text-sm sm:text-base font-extrabold text-ink whitespace-nowrap">
                  {UI_TEXT.brand[lang]}
                </p>
              </div>
            </Link>

            {/* Desktop Center Nav Pills */}
            <nav
              aria-label="Primary"
              className="hidden xl:flex items-center gap-1 rounded-full border border-sandstone bg-white/80 p-1 shadow-xs"
            >
              {NAV_ITEMS.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-all",
                      active
                        ? "bg-saffron text-white shadow-sm"
                        : "text-ink-muted hover:bg-amber-50 hover:text-ink"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {UI_TEXT.nav[item.key][lang]}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 rounded-full border border-sandstone bg-white px-3 py-1.5 text-xs font-bold text-ink hover:border-gold hover:bg-amber-50/70 transition-colors whitespace-nowrap"
                title="Change Language"
              >
                <Globe2 className="w-3.5 h-3.5 text-saffron" />
                {lang === "mr" ? "EN" : "मराठी"}
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="inline-flex items-center justify-center rounded-full border border-sandstone bg-white p-2 text-ink-muted hover:border-gold hover:bg-amber-50/70 hover:text-saffron transition-colors"
                aria-label={UI_TEXT.actions.settings[lang]}
                title={UI_TEXT.actions.settings[lang]}
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tablet / Mobile Horizontal Pill Nav */}
          <nav
            aria-label="Secondary"
            className="flex xl:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 pt-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap border shrink-0 transition-colors",
                    active
                      ? "bg-saffron border-saffron text-white"
                      : "bg-white border-sandstone text-ink-muted"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {UI_TEXT.nav[item.key][lang]}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={cn(
          "flex-1 w-full mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8",
          currentTrack ? "pb-28" : "pb-14"
        )}
      >
        {children}
      </main>

      {/* Subtle Devotional Footer */}
      <footer className="no-print border-t border-sandstone bg-white/70 mt-auto">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex items-center gap-2.5">
            <TirupatiEmblem className="w-7 h-7" />
            <div>
              <p className="font-bold text-ink">{UI_TEXT.brand[lang]}</p>
              <p>{lang === "mr" ? "गोविंदा! गोविंदा! — श्री व्यंकटेश कृपेने सुखरूप यात्रा" : "Govinda! Govinda! — Blessed Tirumala Pilgrimage Portal"}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 font-semibold text-amber-900">
              <PhoneCall className="w-3.5 h-3.5" />
              TTD Helpline: 0877-2277777
            </span>
            <Link href="/receipts" className="hover:text-saffron font-medium">
              {UI_TEXT.nav.receipts[lang]}
            </Link>
            <Link href="/itinerary" className="hover:text-saffron font-medium">
              {UI_TEXT.nav.itinerary[lang]}
            </Link>
            <Link href="/audio" className="hover:text-saffron font-medium">
              {UI_TEXT.nav.audio[lang]}
            </Link>
          </div>
        </div>
      </footer>

      {/* Persistent Bottom Mini Audio Player Bar */}
      {currentTrack && (
        <div className="no-print fixed bottom-0 inset-x-0 z-50 border-t border-gold/40 bg-[#FFFDF8]/95 backdrop-blur-lg shadow-[0_-8px_30px_-10px_rgba(120,53,15,0.2)]">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-2.5 flex items-center gap-3 sm:gap-5">
            <img
              src={currentTrack.coverUrl || "/images/audio-cover.jpg"}
              alt={currentTrack.title}
              className="w-11 h-11 rounded-xl object-cover border border-sandstone shrink-0"
            />
            <div className="min-w-0 flex-1 sm:flex-none sm:w-56">
              <p className="text-xs sm:text-sm font-bold text-ink truncate flex items-center gap-2">
                {currentTrack.title}
              </p>
              <p className="text-[11px] text-ink-muted truncate">{currentTrack.artist}</p>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={playPrev}
                className="hidden sm:inline-flex p-1.5 rounded-full text-ink-muted hover:bg-amber-100/70 hover:text-ink"
                aria-label="Previous"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                className="w-9 h-9 rounded-full bg-saffron text-white flex items-center justify-center hover:bg-saffron-dark shadow-sm"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={playNext}
                className="p-1.5 rounded-full text-ink-muted hover:bg-amber-100/70 hover:text-ink"
                aria-label="Next"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Scrub */}
            <div className="hidden md:flex items-center gap-2.5 flex-1">
              <span className="text-[11px] font-mono text-ink-muted w-9 text-right">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={currentTime}
                onChange={(e) => seekTo(Number(e.target.value))}
                className="w-full accent-[#C25B00] h-1.5 cursor-pointer"
                aria-label="Seek audio"
              />
              <span className="text-[11px] font-mono text-ink-muted w-9">
                {duration ? formatTime(duration) : currentTrack.duration}
              </span>
            </div>

            {/* Waveform & Volume */}
            <div className="hidden sm:flex items-center gap-2">
              {isPlaying && (
                <div className="flex items-end gap-0.5 h-4 mr-1">
                  <span className="w-0.5 h-full bg-saffron rounded-full wave-bar-1" />
                  <span className="w-0.5 h-full bg-gold rounded-full wave-bar-2" />
                  <span className="w-0.5 h-full bg-saffron rounded-full wave-bar-3" />
                  <span className="w-0.5 h-full bg-gold rounded-full wave-bar-4" />
                </div>
              )}
              <button
                type="button"
                onClick={toggleMute}
                className="p-1.5 rounded-full text-ink-muted hover:bg-amber-100/70 hover:text-ink"
                aria-label="Toggle mute"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="button"
              onClick={closePlayer}
              className="p-1.5 rounded-full text-ink-muted hover:bg-amber-100/70 hover:text-ink shrink-0"
              aria-label="Close player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Trip Settings Modal */}
      <TripSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={() => {
          window.dispatchEvent(new Event("tby:refresh"));
        }}
      />
    </>
  );
}
