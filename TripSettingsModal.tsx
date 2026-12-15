"use client";

import React, { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useApp } from "@/components/AppProviders";
import { Loader2, Save } from "lucide-react";

interface SettingsFormState {
  tripName: string;
  tripNameEn: string;
  subtitle: string;
  departureLocation: string;
  startDate: string;
  endDate: string;
  targetBudget: string;
  perMemberTarget: string;
  organizerName: string;
  organizerPhone: string;
  announcement: string;
  helplineInfo: string;
}

const DEFAULT_FORM: SettingsFormState = {
  tripName: "श्री तिरुपती बालाजी महायात्रा २०२६",
  tripNameEn: "Sri Tirupati Balaji Yatra 2026",
  subtitle: "",
  departureLocation: "",
  startDate: "2026-05-14",
  endDate: "2026-05-17",
  targetBudget: "120000",
  perMemberTarget: "10000",
  organizerName: "",
  organizerPhone: "",
  announcement: "",
  helplineInfo: "",
};

export function TripSettingsModal({
  open,
  onClose,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  onSaved?: () => void;
}) {
  const { lang, toast } = useApp();
  const [form, setForm] = useState<SettingsFormState>(DEFAULT_FORM);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (!active || !d) return;
        setForm({
          tripName: d.tripName ?? "",
          tripNameEn: d.tripNameEn ?? "",
          subtitle: d.subtitle ?? "",
          departureLocation: d.departureLocation ?? "",
          startDate: d.startDate ?? "",
          endDate: d.endDate ?? "",
          targetBudget: String(d.targetBudget ?? "120000"),
          perMemberTarget: String(d.perMemberTarget ?? "10000"),
          organizerName: d.organizerName ?? "",
          organizerPhone: d.organizerPhone ?? "",
          announcement: d.announcement ?? "",
          helplineInfo: d.helplineInfo ?? "",
        });
      })
      .catch(() => {
        if (active) toast("सेटिंग्ज लोड करता आल्या नाहीत", "error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, toast]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          targetBudget: Number(form.targetBudget),
          perMemberTarget: Number(form.perMemberTarget),
        }),
      });
      if (!res.ok) throw new Error("save failed");
      toast(lang === "mr" ? "यात्रा सेटिंग्ज जतन झाल्या!" : "Trip settings saved!");
      onSaved?.();
      onClose();
    } catch {
      toast(lang === "mr" ? "जतन करताना त्रुटी आली" : "Failed to save settings", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={lang === "mr" ? "यात्रा सेटिंग्ज व सूचना फलक" : "Trip Settings & Announcements"}
      subtitle={
        lang === "mr"
          ? "यात्रेचे नाव, तारखा, निधी लक्ष्य आणि महत्त्वाच्या सूचना अद्यतन करा."
          : "Customize trip name, dates, target budget, and group announcement."
      }
      maxWidthClass="max-w-2xl"
    >
      {loading ? (
        <div className="flex items-center justify-center py-12 text-ink-muted">
          <Loader2 className="w-5 h-5 animate-spin mr-2 text-saffron" />
          लोड होत आहे...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "यात्रेचे नाव (मराठी) *" : "Trip Name (Marathi) *"}
              </label>
              <input
                required
                value={form.tripName}
                onChange={(e) => setForm({ ...form, tripName: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "यात्रेचे नाव (English)" : "Trip Name (English)"}
              </label>
              <input
                value={form.tripNameEn}
                onChange={(e) => setForm({ ...form, tripNameEn: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "सुरुवातीची तारीख *" : "Start Date *"}
              </label>
              <input
                type="date"
                required
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "परतीची तारीख *" : "End Date *"}
              </label>
              <input
                type="date"
                required
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "निघण्याचे ठिकाण" : "Departure Point"}
              </label>
              <input
                value={form.departureLocation}
                onChange={(e) => setForm({ ...form, departureLocation: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "एकूण निधी लक्ष्य (₹) *" : "Target Budget (₹) *"}
              </label>
              <input
                type="number"
                min={1}
                required
                value={form.targetBudget}
                onChange={(e) => setForm({ ...form, targetBudget: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "प्रति सदस्य वर्गणी (₹)" : "Per Member Target (₹)"}
              </label>
              <input
                type="number"
                min={0}
                value={form.perMemberTarget}
                onChange={(e) => setForm({ ...form, perMemberTarget: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:border-saffron"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "आयोजक नाव *" : "Organizer Name *"}
              </label>
              <input
                required
                value={form.organizerName}
                onChange={(e) => setForm({ ...form, organizerName: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                {lang === "mr" ? "संपर्क क्रमांक" : "Organizer Phone"}
              </label>
              <input
                value={form.organizerPhone}
                onChange={(e) => setForm({ ...form, organizerPhone: e.target.value })}
                className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">
              {lang === "mr" ? "महत्त्वाची सूचना (डॅशबोर्डवर दिसेल)" : "Group Announcement"}
            </label>
            <textarea
              rows={3}
              value={form.announcement}
              onChange={(e) => setForm({ ...form, announcement: e.target.value })}
              className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">
              {lang === "mr" ? "हेल्पलाइन माहिती" : "Helpline Details"}
            </label>
            <input
              value={form.helplineInfo}
              onChange={(e) => setForm({ ...form, helplineInfo: e.target.value })}
              className="w-full rounded-xl border border-sandstone bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-saffron"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-sandstone">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-sandstone px-4 py-2 text-sm font-semibold text-ink-muted hover:bg-amber-50"
            >
              {lang === "mr" ? "रद्द करा" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-saffron px-5 py-2 text-sm font-semibold text-white hover:bg-saffron-dark disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {lang === "mr" ? "जतन करा" : "Save Changes"}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
