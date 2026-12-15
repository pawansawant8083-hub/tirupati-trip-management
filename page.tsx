"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Heart,
  Plus,
  Trash2,
  Upload,
  Loader2,
  Music2,
  Volume2,
  VolumeX,
  Headphones,
} from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { AUDIO_CATEGORIES } from "@/lib/i18n";
import { formatTime } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import type { AudioTrack } from "@/db/schema";

interface AudioForm {
  title: string;
  artist: string;
  category: string;
  duration: string;
  audioUrl: string;
  coverUrl: string;
  lyricsSnippet: string;
}

const emptyForm = (): AudioForm => ({
  title: "",
  artist: "भक्तिसंग्रह",
  category: "सुप्रभातम्",
  duration: "3:00",
  audioUrl: "",
  coverUrl: "/images/audio-cover.jpg",
  lyricsSnippet: "",
});

export default function AudioPage() {
  const {
    lang,
    toast,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    isMuted,
    playTrack,
    togglePlayPause,
    playNext,
    playPrev,
    seekTo,
    toggleMute,
    setPlaylist,
  } = useApp();

  const [tracks, setTracks] = useState<AudioTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("सर्व");

  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState<AudioForm>(emptyForm());
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadAudio = useCallback(async () => {
    try {
      const res = await fetch("/api/audio", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data)) {
        setTracks(data);
        setPlaylist(data);
      }
    } catch {
      toast("भक्तिसंग्रह लोड करताना त्रुटी", "error");
    } finally {
      setLoading(false);
    }
  }, [setPlaylist, toast]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void loadAudio();
    }, 0);
    return () => window.clearTimeout(id);
  }, [loadAudio]);

  const filtered = useMemo(
    () => tracks.filter((t) => categoryFilter === "सर्व" || t.category === categoryFilter),
    [tracks, categoryFilter]
  );

  const featured = currentTrack ?? tracks[0] ?? null;

  async function handleFileUpload(file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "upload error");
      setForm((prev) => ({
        ...prev,
        audioUrl: data.url,
        title: prev.title || file.name.replace(/\.[^.]+$/, ""),
      }));
      toast("ऑडिओ फाईल अपलोड झाली!");
    } catch (err: unknown) {
      toast(err instanceof Error ? err.message : "अपलोड करताना त्रुटी", "error");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast("नवीन भजन जोडले गेले!");
      setAddOpen(false);
      setForm(emptyForm());
      await loadAudio();
    } catch {
      toast("जतन करताना त्रुटी आली", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleLike(id: number) {
    const res = await fetch(`/api/audio/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like" }),
    });
    if (!res.ok) return;
    const updated = (await res.json()) as AudioTrack;
    setTracks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }

  async function handleDelete(t: AudioTrack) {
    if (!window.confirm(`"${t.title}" काढून टाकायचे का?`)) return;
    const res = await fetch(`/api/audio/${t.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast("हटवताना त्रुटी", "error");
      return;
    }
    setTracks((prev) => prev.filter((x) => x.id !== t.id));
    toast("ऑडिओ हटवला गेला");
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-saffron">
            {lang === "mr" ? "भक्तिसंग्रह व मंत्रजप" : "Devotional Jukebox"}
          </p>
          <h1 className="font-display text-3xl font-bold text-ink mt-0.5">
            {lang === "mr" ? "ऑडिओ भजने, सुप्रभातम् व आरती" : "Devotional Audio"}
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            {lang === "mr"
              ? "प्रवासादरम्यान श्री व्यंकटेश्वर सुप्रभातम्, गोविंदा नामस्मरण व आरती ऐका किंवा तुमची MP3 भजने जोडा."
              : "Listen to tranquil temple chants during the journey or upload your own MP3 bhajans."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(emptyForm());
            setAddOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-saffron px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-saffron-dark shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          भजन / ऑडिओ जोडा
        </button>
      </div>

      {/* Featured Devotional Player Hero */}
      {featured && (
        <section className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-[#2B180B] via-[#4A250C] to-[#7A3A06] text-white p-6 sm:p-8 shadow-[0_20px_50px_-20px_rgba(120,53,15,0.45)]">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
            <div className="relative shrink-0">
              <img
                src={featured.coverUrl || "/images/audio-cover.jpg"}
                alt={featured.title}
                className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl object-cover border-2 border-amber-300/60 shadow-2xl"
              />
              {isPlaying && currentTrack?.id === featured.id && (
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 flex items-end gap-1 rounded-full bg-saffron border border-amber-300 px-3 py-1.5 shadow-lg h-7">
                  <span className="w-1 h-full bg-amber-100 rounded-full wave-bar-1" />
                  <span className="w-1 h-full bg-white rounded-full wave-bar-2" />
                  <span className="w-1 h-full bg-amber-100 rounded-full wave-bar-3" />
                  <span className="w-1 h-full bg-white rounded-full wave-bar-4" />
                </div>
              )}
            </div>

            <div className="flex-1 w-full text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/20 border border-amber-200/30 px-3 py-1 text-[11px] font-bold text-amber-200">
                <Headphones className="w-3.5 h-3.5" />
                {featured.category} • {currentTrack?.id === featured.id && isPlaying ? "सुरू आहे..." : "ऐकण्यासाठी तयार"}
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#FFFBF2]">
                {featured.title}
              </h2>
              <p className="mt-1 text-sm text-amber-100/85">{featured.artist}</p>

              {featured.lyricsSnippet && (
                <p className="mt-4 rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-xs sm:text-sm text-amber-50 font-display italic leading-relaxed">
                  “{featured.lyricsSnippet}”
                </p>
              )}

              {/* Seek Bar */}
              <div className="mt-5 flex items-center gap-3">
                <span className="font-mono text-xs text-amber-200 w-10 text-right">
                  {currentTrack?.id === featured.id ? formatTime(currentTime) : "0:00"}
                </span>
                <input
                  type="range"
                  min={0}
                  max={currentTrack?.id === featured.id && duration ? duration : 1}
                  step={0.1}
                  value={currentTrack?.id === featured.id ? currentTime : 0}
                  onChange={(e) => seekTo(Number(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 cursor-pointer"
                />
                <span className="font-mono text-xs text-amber-200 w-10">
                  {currentTrack?.id === featured.id && duration ? formatTime(duration) : featured.duration}
                </span>
              </div>

              {/* Player Controls */}
              <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
                <button
                  type="button"
                  onClick={playPrev}
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
                  aria-label="Previous track"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    currentTrack?.id === featured.id ? togglePlayPause() : playTrack(featured, tracks)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#2B180B] font-extrabold px-6 py-3 shadow-lg transition-colors"
                >
                  {currentTrack?.id === featured.id && isPlaying ? (
                    <>
                      <Pause className="w-5 h-5" /> थांबवा
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 ml-0.5" /> आता ऐका
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={playNext}
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
                  aria-label="Next track"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="ml-2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                  aria-label="Mute"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {["सर्व", ...AUDIO_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-full border px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
              categoryFilter === cat
                ? "bg-saffron border-saffron text-white"
                : "bg-white border-sandstone text-ink-muted hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Playlist Cards */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-ink-muted">
          <Loader2 className="w-6 h-6 animate-spin text-saffron mr-2" /> लोड होत आहे...
        </div>
      ) : filtered.length === 0 ? (
        <div className="temple-card rounded-2xl p-14 text-center text-ink-muted">
          <Music2 className="w-10 h-10 mx-auto mb-2 opacity-35" />
          <p>या विभागात भजने नाहीत.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((t) => {
            const active = currentTrack?.id === t.id;
            return (
              <div
                key={t.id}
                className={`temple-card rounded-2xl p-4 flex items-center gap-4 transition-all ${
                  active ? "border-gold bg-gold-soft/55 shadow-md" : "hover:border-amber-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => (active ? togglePlayPause() : playTrack(t, tracks))}
                  className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 group"
                >
                  <img
                    src={t.coverUrl || "/images/audio-cover.jpg"}
                    alt={t.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 bg-black/35 group-hover:bg-black/45 flex items-center justify-center text-white">
                    {active && isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-0.5" />
                    )}
                  </span>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-saffron">
                      {t.category}
                    </span>
                    <span className="text-[11px] font-mono text-ink-muted">{t.duration}</span>
                  </div>
                  <h3 className="mt-1 font-bold text-sm sm:text-base text-ink truncate">{t.title}</h3>
                  <p className="text-xs text-ink-muted truncate">{t.artist}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleLike(t.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-50 hover:bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-700"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    {t.likes}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t)}
                    className="rounded-full p-1.5 text-ink-muted hover:bg-red-50 hover:text-kumkum"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload / Add Audio Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="नवीन भजन / ऑडिओ ट्रॅक जोडा"
        subtitle="MP3, WAV किंवा M4A ऑडिओ अपलोड करा किंवा लिंक द्या."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/45 px-4 py-5 text-center cursor-pointer hover:bg-amber-50">
            {uploading ? (
              <Loader2 className="w-6 h-6 animate-spin text-saffron" />
            ) : (
              <Upload className="w-6 h-6 text-saffron" />
            )}
            <span className="text-xs font-bold text-ink">
              {uploading ? "अपलोड होत आहे..." : "ऑडिओ फाईल निवडा (MP3 / WAV / M4A)"}
            </span>
            <input
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
            />
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">भजनाचे नाव *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="उदा. श्रीनिवासा गोविंदा"
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">विभाग</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3 py-2.5 text-sm"
              >
                {AUDIO_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">गायक / स्रोत</label>
              <input
                value={form.artist}
                onChange={(e) => setForm({ ...form, artist: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">कालावधी</label>
              <input
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="3:45"
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">ऑडिओ URL *</label>
            <input
              required
              value={form.audioUrl}
              onChange={(e) => setForm({ ...form, audioUrl: e.target.value })}
              placeholder="अपलोड करा किंवा लिंक पेस्ट करा..."
              className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">श्लोक / ओळी (ऐच्छिक)</label>
            <textarea
              rows={2}
              value={form.lyricsSnippet}
              onChange={(e) => setForm({ ...form, lyricsSnippet: e.target.value })}
              className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-sandstone">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="rounded-xl border border-sandstone px-4 py-2 text-sm font-semibold text-ink-muted"
            >
              रद्द करा
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-bold text-white hover:bg-saffron-dark"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              जतन करा
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
