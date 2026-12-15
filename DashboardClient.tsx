"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  IndianRupee,
  Wallet,
  Scale,
  Users,
  ReceiptText,
  Images,
  Music2,
  CalendarDays,
  ArrowUpRight,
  Play,
  Pause,
  Megaphone,
  CheckSquare,
  MapPin,
  Plus,
  Loader2,
  Sparkles,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useApp } from "@/components/AppProviders";
import { EXPENSE_COLORS, EXPENSE_CATEGORY_EN, UI_TEXT } from "@/lib/i18n";
import { formatINR, formatDateShort, toNum, getInitials } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";
import { ReceiptDocument, type ReceiptData } from "@/components/ReceiptDocument";
import type { AudioTrack, Deposit, Expense, MediaItem, TripSettings } from "@/db/schema";

interface SummaryResponse {
  settings: TripSettings;
  kpis: {
    totalCollected: number;
    totalExpenses: number;
    remainingBalance: number;
    memberCount: number;
    perPersonShare: number;
    targetBudget: number;
    collectionPercent: number;
    depositCount: number;
    expenseCount: number;
    photoCount: number;
    videoCount: number;
    audioCount: number;
    itineraryDoneCount: number;
    itineraryTotalCount: number;
    checklistDoneCount: number;
    checklistTotalCount: number;
  };
  categoryBreakdown: { category: string; amount: number; percentage: number }[];
  memberStats: {
    id: number;
    name: string;
    role: string;
    avatarColor: string;
    deposited: number;
    targetContribution: string;
    pendingContribution: number;
  }[];
  recentDeposits: Deposit[];
  recentExpenses: Expense[];
  featuredMedia: MediaItem[];
  featuredAudio: AudioTrack[];
}

export function DashboardClient() {
  const { lang, playTrack, currentTrack, isPlaying, togglePlayPause } = useApp();
  const [data, setData] = useState<SummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [ledgerTab, setLedgerTab] = useState<"deposits" | "expenses">("deposits");
  const [receiptOpen, setReceiptOpen] = useState<ReceiptData | null>(null);

  const loadSummary = useCallback(async () => {
    try {
      const res = await fetch("/api/summary", { cache: "no-store" });
      if (!res.ok) throw new Error("failed");
      const json = (await res.json()) as SummaryResponse;
      setData(json);
    } catch {
      // handled gracefully in empty state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void loadSummary();
    }, 0);
    const handler = () => void loadSummary();
    window.addEventListener("tby:refresh", handler);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("tby:refresh", handler);
    };
  }, [loadSummary]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-ink-muted">
        <Loader2 className="w-7 h-7 animate-spin text-saffron mb-3" />
        <p className="text-sm font-medium">
          {lang === "mr" ? "यात्रेची माहिती लोड होत आहे..." : "Loading pilgrimage overview..."}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="temple-card rounded-2xl p-10 text-center">
        <p className="text-ink-muted">माहिती लोड करताना अडचण आली. कृपया पृष्ठ रिफ्रेश करा.</p>
      </div>
    );
  }

  const { settings, kpis, categoryBreakdown, memberStats, recentDeposits, recentExpenses, featuredMedia, featuredAudio } = data;

  const daysUntil = (() => {
    const start = new Date(settings.startDate + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.ceil((start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  })();

  const chartData = categoryBreakdown.map((c) => ({
    name: lang === "mr" ? c.category : EXPENSE_CATEGORY_EN[c.category] ?? c.category,
    value: c.amount,
    rawCategory: c.category,
    percentage: c.percentage,
    fill: EXPENSE_COLORS[c.category] ?? "#C25B00",
  }));

  const memberBarData = memberStats.slice(0, 6).map((m) => ({
    name: m.name.split(" ")[0],
    deposited: m.deposited,
    target: toNum(m.targetContribution),
  }));

  return (
    <div className="space-y-7">
      {/* SERENE DEVOTIONAL HERO BANNER */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-200/80 shadow-[0_18px_50px_-20px_rgba(120,53,15,0.28)] min-h-[290px] sm:min-h-[340px] flex items-end">
        <img
          src="/images/tirupati-hero.jpg"
          alt="Tirumala Sri Venkateswara Golden Temple Gopuram"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#23140A]/90 via-[#2C180B]/68 to-[#2C180B]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F1209]/75 via-transparent to-transparent" />

        <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl text-white">
            <div className="inline-flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 backdrop-blur-sm px-3 py-1 text-xs font-bold text-amber-200">
                <Sparkles className="w-3.5 h-3.5" />
                {UI_TEXT.invocation[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                {settings.departureLocation}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#FFFBF2]">
              {lang === "mr" ? settings.tripName : settings.tripNameEn}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-amber-50/90 max-w-xl leading-relaxed">
              {settings.subtitle}
            </p>

            {/* Quick CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link
                href="/deposits"
                className="inline-flex items-center gap-1.5 rounded-full bg-saffron hover:bg-[#D46500] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md transition-colors"
              >
                <Plus className="w-4 h-4" />
                {UI_TEXT.actions.addDeposit[lang]}
              </Link>
              <Link
                href="/expenses"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/95 hover:bg-white px-4 py-2 text-xs sm:text-sm font-bold text-ink shadow-sm transition-colors"
              >
                <Wallet className="w-4 h-4 text-saffron" />
                {UI_TEXT.actions.addExpense[lang]}
              </Link>
              <Link
                href="/receipts"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <ReceiptText className="w-4 h-4 text-amber-300" />
                {UI_TEXT.nav.receipts[lang]}
              </Link>
            </div>
          </div>

          {/* Date / Countdown Frosted Card */}
          <div className="shrink-0 rounded-2xl border border-white/25 bg-white/12 backdrop-blur-md px-5 py-4 text-white min-w-[210px]">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              {lang === "mr" ? "यात्रा कालावधी" : "Yatra Schedule"}
            </p>
            <p className="mt-1 text-sm font-bold">
              {formatDateShort(settings.startDate, lang)} — {formatDateShort(settings.endDate, lang)}
            </p>
            <div className="mt-2.5 pt-2.5 border-t border-white/20 flex items-baseline justify-between gap-3">
              <span className="text-xs text-amber-100/90">
                {daysUntil > 0
                  ? lang === "mr"
                    ? "बाकी दिवस"
                    : "Days Left"
                  : daysUntil === 0
                  ? lang === "mr"
                    ? "आज प्रस्थान!"
                    : "Departure Today!"
                  : lang === "mr"
                  ? "यात्रा स्मृती"
                  : "Sacred Memories"}
              </span>
              <span className="font-mono text-2xl font-extrabold text-amber-300 tabular-nums">
                {daysUntil > 0 ? daysUntil : daysUntil === 0 ? "🙏" : "✓"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENT BANNER */}
      {settings.announcement && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/90 bg-gold-soft/75 px-4 sm:px-5 py-3.5 text-ink">
          <div className="mt-0.5 rounded-full bg-saffron/15 p-2 text-saffron shrink-0">
            <Megaphone className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold text-saffron uppercase tracking-wide">
              {lang === "mr" ? "महत्त्वाची यात्रा सूचना" : "Important Yatra Notice"}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-ink leading-relaxed">{settings.announcement}</p>
          </div>
        </div>
      )}

      {/* 4-KPI FINANCIAL PULSE GRID */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Collected */}
        <Link href="/deposits" className="temple-card temple-card-hover rounded-2xl p-5 block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted">{UI_TEXT.kpis.collected[lang]}</span>
            <span className="rounded-xl bg-emerald-50 p-2 text-emerald-700 border border-emerald-100">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl sm:text-[28px] font-extrabold text-emerald-800 tabular-nums">
            {formatINR(kpis.totalCollected)}
          </p>
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-ink-muted mb-1">
              <span>
                {UI_TEXT.kpis.target[lang]}: {formatINR(kpis.targetBudget)}
              </span>
              <span className="text-emerald-700 font-mono">{kpis.collectionPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-emerald-100/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${kpis.collectionPercent}%` }}
              />
            </div>
          </div>
        </Link>

        {/* Expenses */}
        <Link href="/expenses" className="temple-card temple-card-hover rounded-2xl p-5 block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted">{UI_TEXT.kpis.spent[lang]}</span>
            <span className="rounded-xl bg-amber-50 p-2 text-saffron border border-amber-200/70">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl sm:text-[28px] font-extrabold text-saffron tabular-nums">
            {formatINR(kpis.totalExpenses)}
          </p>
          <p className="mt-3 text-xs text-ink-muted flex items-center justify-between">
            <span>
              {kpis.expenseCount} {lang === "mr" ? "खर्च नोंदी" : "expense entries"}
            </span>
            <span className="inline-flex items-center gap-0.5 text-saffron font-semibold">
              {lang === "mr" ? "तपशील" : "View"} <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </p>
        </Link>

        {/* Balance */}
        <Link href="/itinerary" className="temple-card temple-card-hover rounded-2xl p-5 block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted">{UI_TEXT.kpis.balance[lang]}</span>
            <span
              className={`rounded-xl p-2 border ${
                kpis.remainingBalance >= 0
                  ? "bg-amber-50 text-gold border-amber-200"
                  : "bg-red-50 text-kumkum border-red-200"
              }`}
            >
              <Scale className="w-4 h-4" />
            </span>
          </div>
          <p
            className={`mt-3 font-mono text-2xl sm:text-[28px] font-extrabold tabular-nums ${
              kpis.remainingBalance >= 0 ? "text-ink" : "text-kumkum"
            }`}
          >
            {formatINR(kpis.remainingBalance)}
          </p>
          <p className="mt-3 text-xs text-ink-muted flex items-center justify-between">
            <span>
              {kpis.remainingBalance >= 0
                ? lang === "mr"
                  ? "सुयोग्य शिल्लक निधी"
                  : "Surplus fund available"
                : lang === "mr"
                ? "अतिरिक्त निधी आवश्यक"
                : "Additional fund needed"}
            </span>
          </p>
        </Link>

        {/* Members */}
        <Link href="/members" className="temple-card temple-card-hover rounded-2xl p-5 block">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink-muted">{UI_TEXT.kpis.members[lang]}</span>
            <span className="rounded-xl bg-orange-50 p-2 text-amber-800 border border-orange-200/70">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-3 font-mono text-2xl sm:text-[28px] font-extrabold text-ink tabular-nums">
            {kpis.memberCount}{" "}
            <span className="text-sm font-sans font-semibold text-ink-muted">
              {lang === "mr" ? "सदस्य" : "pilgrims"}
            </span>
          </p>
          <p className="mt-3 text-xs text-ink-muted flex items-center justify-between">
            <span>{UI_TEXT.kpis.perPersonShare[lang]}:</span>
            <span className="font-mono font-bold text-ink">{formatINR(kpis.perPersonShare)}</span>
          </p>
        </Link>
      </section>

      {/* ANALYTICS CHARTS */}
      <section className="grid lg:grid-cols-12 gap-5">
        {/* Donut Chart: Expense Breakdown */}
        <div className="temple-card rounded-2xl p-5 sm:p-6 lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-ink">
                {lang === "mr" ? "खर्च विभागणी" : "Expense Breakdown"}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "mr" ? "विभागानुसार एकूण खर्चाचा आढावा" : "Distribution by trip category"}
              </p>
            </div>
            <Link
              href="/expenses"
              className="text-xs font-bold text-saffron hover:underline inline-flex items-center gap-0.5"
            >
              {lang === "mr" ? "सर्व खर्च" : "All"} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {chartData.length > 0 ? (
            <div className="flex-1 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-52 h-52 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={56}
                      outerRadius={86}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {chartData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: unknown) => [formatINR(Number(val)), lang === "mr" ? "खर्च" : "Spent"]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #EFE4D2",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 w-full space-y-2.5">
                {chartData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="font-semibold text-ink truncate">{item.name}</span>
                    </span>
                    <span className="font-mono font-bold text-ink-muted shrink-0 tabular-nums">
                      {formatINR(item.value)} ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink-muted py-12 text-center">अद्याप कोणताही खर्च नोंदवलेला नाही.</p>
          )}
        </div>

        {/* Bar Chart: Member Deposit Overview */}
        <div className="temple-card rounded-2xl p-5 sm:p-6 lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-ink">
                {lang === "mr" ? "यात्रेकरू निधी संकलन स्थिती" : "Member Fund Contributions"}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "mr" ? "लक्ष्य वर्गणीच्या तुलनेत जमा झालेली रक्कम" : "Deposited vs target contribution per member"}
              </p>
            </div>
            <Link
              href="/members"
              className="text-xs font-bold text-saffron hover:underline inline-flex items-center gap-0.5"
            >
              {lang === "mr" ? "सर्व सदस्य" : "View All"} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="w-full h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={memberBarData} barGap={4} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3EADF" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6B5340" }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`}
                  tick={{ fontSize: 11, fill: "#8F755F" }}
                  axisLine={false}
                  tickLine={false}
                  width={48}
                />
                <Tooltip
                  formatter={(v: unknown, name: unknown) => [
                    formatINR(Number(v)),
                    name === "deposited"
                      ? lang === "mr"
                        ? "जमा"
                        : "Deposited"
                      : lang === "mr"
                      ? "लक्ष्य"
                      : "Target",
                  ]}
                  contentStyle={{ borderRadius: "12px", border: "1px solid #EFE4D2", fontSize: "12px" }}
                />
                <Bar dataKey="target" fill="#EFE4D2" radius={[6, 6, 0, 0]} maxBarSize={26} />
                <Bar dataKey="deposited" fill="#C25B00" radius={[6, 6, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* EXPLORE ALL SECTIONS — VISUAL QUICK HUBS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/receipts"
          className="temple-card temple-card-hover rounded-2xl p-5 flex items-start gap-3.5"
        >
          <div className="rounded-xl bg-gold-soft p-3 text-amber-800 border border-amber-200/70 shrink-0">
            <ReceiptText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-ink text-sm">{UI_TEXT.nav.receipts[lang]}</h3>
            <p className="mt-1 text-xs text-ink-muted leading-snug">
              {kpis.depositCount} {lang === "mr" ? "जमा पावत्या व" : "deposit &"} {kpis.expenseCount}{" "}
              {lang === "mr" ? "खर्च व्हाउचर प्रिंट करा" : "vouchers"}
            </p>
          </div>
        </Link>

        <Link
          href="/gallery"
          className="temple-card temple-card-hover rounded-2xl p-5 flex items-start gap-3.5"
        >
          <div className="rounded-xl bg-orange-50 p-3 text-saffron border border-orange-200/70 shrink-0">
            <Images className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-ink text-sm">{UI_TEXT.nav.gallery[lang]}</h3>
            <p className="mt-1 text-xs text-ink-muted leading-snug">
              {kpis.photoCount} {lang === "mr" ? "फोटो व" : "photos &"} {kpis.videoCount}{" "}
              {lang === "mr" ? "व्हिडिओ स्मृतीदालन" : "videos"}
            </p>
          </div>
        </Link>

        <Link
          href="/audio"
          className="temple-card temple-card-hover rounded-2xl p-5 flex items-start gap-3.5"
        >
          <div className="rounded-xl bg-amber-50 p-3 text-amber-700 border border-amber-200/70 shrink-0">
            <Music2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-ink text-sm">{UI_TEXT.nav.audio[lang]}</h3>
            <p className="mt-1 text-xs text-ink-muted leading-snug">
              {kpis.audioCount}{" "}
              {lang === "mr" ? "सुप्रभातम्, स्तोत्रे व भजने ऐका" : "devotional bhajans & mantras"}
            </p>
          </div>
        </Link>

        <Link
          href="/itinerary"
          className="temple-card temple-card-hover rounded-2xl p-5 flex items-start gap-3.5"
        >
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700 border border-emerald-200/70 shrink-0">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-ink text-sm">
              {lang === "mr" ? "वेळापत्रक व तयारी यादी" : "Itinerary & Checklist"}
            </h3>
            <p className="mt-1 text-xs text-ink-muted leading-snug flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5 text-emerald-700" />
              {kpis.checklistDoneCount}/{kpis.checklistTotalCount}{" "}
              {lang === "mr" ? "तयारी पूर्ण" : "items ready"}
            </p>
          </div>
        </Link>
      </section>

      {/* RECENT LEDGER + SACRED AUDIO SHELF */}
      <section className="grid lg:grid-cols-12 gap-5">
        {/* Recent Ledger */}
        <div className="temple-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-bold text-ink">
              {lang === "mr" ? "अलीकडील जमा व खर्च नोंदी" : "Recent Transactions"}
            </h2>
            <div className="inline-flex rounded-full border border-sandstone bg-[#FCFAF6] p-1">
              <button
                type="button"
                onClick={() => setLedgerTab("deposits")}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                  ledgerTab === "deposits"
                    ? "bg-saffron text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {UI_TEXT.nav.deposits[lang]}
              </button>
              <button
                type="button"
                onClick={() => setLedgerTab("expenses")}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                  ledgerTab === "expenses"
                    ? "bg-saffron text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {UI_TEXT.nav.expenses[lang]}
              </button>
            </div>
          </div>

          <div className="divide-y divide-sandstone/80">
            {ledgerTab === "deposits"
              ? recentDeposits.map((d) => (
                  <div key={d.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0">
                        {getInitials(d.payerName)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink truncate">{d.payerName}</p>
                        <p className="text-[11px] text-ink-muted">
                          <span className="font-mono">{d.receiptNo}</span> • {formatDateShort(d.date, lang)} • {d.paymentMode}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-mono text-sm font-extrabold text-emerald-700 tabular-nums">
                        +{formatINR(d.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setReceiptOpen({
                            kind: "deposit",
                            receiptNo: d.receiptNo,
                            tripName: settings.tripName,
                            tripLocation: settings.departureLocation,
                            organizerName: settings.organizerName,
                            organizerPhone: settings.organizerPhone,
                            personLabel: "यात्रेकरूचे नाव (Received From)",
                            personName: d.payerName,
                            amount: d.amount,
                            date: d.date,
                            paymentMode: d.paymentMode,
                            status: d.status,
                            notes: d.notes,
                          })
                        }
                        className="rounded-lg border border-sandstone bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-saffron hover:bg-amber-50"
                      >
                        {lang === "mr" ? "पावती" : "Receipt"}
                      </button>
                    </div>
                  </div>
                ))
              : recentExpenses.map((e) => (
                  <div key={e.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0"
                        style={{ backgroundColor: EXPENSE_COLORS[e.category] ?? "#C25B00" }}
                      >
                        <Wallet className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-ink truncate">{e.title}</p>
                        <p className="text-[11px] text-ink-muted truncate">
                          {e.category} • {e.paidByName} • {formatDateShort(e.date, lang)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-mono text-sm font-extrabold text-saffron tabular-nums">
                        -{formatINR(e.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setReceiptOpen({
                            kind: "expense",
                            receiptNo: e.receiptNo || `EXP-${e.id}`,
                            tripName: settings.tripName,
                            tripLocation: settings.departureLocation,
                            organizerName: settings.organizerName,
                            organizerPhone: settings.organizerPhone,
                            personLabel: "पैसे दिलेले सदस्य (Paid By)",
                            personName: e.paidByName,
                            secondaryLabel: "विक्रेता / संस्था (Vendor)",
                            secondaryValue: e.vendorName || undefined,
                            title: e.title,
                            category: e.category,
                            amount: e.amount,
                            date: e.date,
                            paymentMode: e.paymentMode,
                            status: "पूर्ण खर्च",
                            notes: e.notes,
                          })
                        }
                        className="rounded-lg border border-sandstone bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-bold text-saffron hover:bg-amber-50"
                      >
                        {lang === "mr" ? "पावती" : "Voucher"}
                      </button>
                    </div>
                  </div>
                ))}
          </div>

          <div className="mt-4 pt-3 border-t border-sandstone flex justify-end">
            <Link
              href={ledgerTab === "deposits" ? "/deposits" : "/expenses"}
              className="text-xs font-bold text-saffron hover:underline inline-flex items-center gap-1"
            >
              {lang === "mr" ? "संपूर्ण यादी पहा" : "Open full ledger"}{" "}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Sacred Audio Mini Shelf */}
        <div className="temple-card rounded-2xl p-5 sm:p-6 lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-ink">
                {lang === "mr" ? "भक्तिसंग्रह व आरती" : "Devotional Audio"}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "mr" ? "येथूनच भजन व मंत्र ऐका" : "Play serene temple chimes & chants"}
              </p>
            </div>
            <Link
              href="/audio"
              className="text-xs font-bold text-saffron hover:underline inline-flex items-center gap-0.5"
            >
              {lang === "mr" ? "सर्व" : "All"} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2.5 flex-1">
            {featuredAudio.map((track) => {
              const active = currentTrack?.id === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => (active ? togglePlayPause() : playTrack(track, featuredAudio))}
                  className={`w-full text-left flex items-center gap-3 rounded-xl border p-2.5 transition-all ${
                    active
                      ? "bg-gold-soft/80 border-gold"
                      : "bg-[#FCFAF6] border-sandstone/80 hover:border-amber-300"
                  }`}
                >
                  <img
                    src={track.coverUrl || "/images/audio-cover.jpg"}
                    alt={track.title}
                    className="w-11 h-11 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-ink truncate">{track.title}</p>
                    <p className="text-[11px] text-ink-muted truncate">{track.artist}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-saffron text-white flex items-center justify-center shrink-0">
                    {active && isPlaying ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED MEMORIES STRIP */}
      {featuredMedia.length > 0 && (
        <section className="temple-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-ink">
                {lang === "mr" ? "निवडक यात्रा छायाचित्रे व व्हिडिओ" : "Featured Pilgrimage Memories"}
              </h2>
              <p className="text-xs text-ink-muted">
                {lang === "mr" ? "तिरुपती बालाजी दर्शनाच्या सुंदर आठवणी" : "Sacred moments captured across Tirumala"}
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-bold text-saffron hover:underline inline-flex items-center gap-0.5"
            >
              {lang === "mr" ? "स्मृतीदालन उघडा" : "Open Gallery"} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {featuredMedia.map((m) => (
              <Link
                key={m.id}
                href="/gallery"
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-sandstone"
              >
                <img
                  src={m.thumbnailUrl || m.url}
                  alt={m.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {m.type === "video" && (
                  <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center">
                    <Play className="w-3 h-3 ml-0.5" />
                  </span>
                )}
                <p className="absolute bottom-2 inset-x-2 text-[11px] font-semibold text-white truncate">
                  {m.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Receipt Preview Modal */}
      <Modal
        open={Boolean(receiptOpen)}
        onClose={() => setReceiptOpen(null)}
        title={lang === "mr" ? "अधिकृत यात्रा पावती" : "Official Yatra Receipt"}
        maxWidthClass="max-w-2xl"
      >
        {receiptOpen && <ReceiptDocument data={receiptOpen} />}
      </Modal>
    </div>
  );
}
