import { z } from "zod";

const positiveAmount = z.preprocess(
  (v) => (typeof v === "string" ? parseFloat(v) : v),
  z.number().finite().positive("रक्कम शून्यापेक्षा जास्त असावी")
);

const nonNegativeAmount = z.preprocess(
  (v) => (typeof v === "string" ? parseFloat(v) : v),
  z.number().finite().min(0)
);

export const settingsSchema = z.object({
  tripName: z.string().min(2).max(160),
  tripNameEn: z.string().min(2).max(160).optional(),
  subtitle: z.string().max(300).optional(),
  departureLocation: z.string().max(160).optional(),
  startDate: z.string().min(4).max(30),
  endDate: z.string().min(4).max(30),
  targetBudget: positiveAmount,
  perMemberTarget: nonNegativeAmount,
  organizerName: z.string().min(2).max(120),
  organizerPhone: z.string().max(40).optional(),
  announcement: z.string().max(800).optional(),
  helplineInfo: z.string().max(400).optional(),
});

export const memberSchema = z.object({
  name: z.string().min(1, "नाव आवश्यक आहे").max(120),
  role: z.string().min(1).max(60).default("सदस्य"),
  phone: z.string().max(40).optional().default(""),
  emergencyContact: z.string().max(40).optional().default(""),
  city: z.string().max(80).optional().default("पुणे"),
  seatNumber: z.string().max(20).optional().default(""),
  avatarColor: z.string().max(20).optional().default("#B84A00"),
  targetContribution: nonNegativeAmount.optional().default(10000),
  notes: z.string().max(400).optional().default(""),
});

export const depositSchema = z.object({
  memberId: z.number().int().positive().nullable().optional(),
  payerName: z.string().min(1, "नाव आवश्यक आहे").max(120),
  amount: positiveAmount,
  date: z.string().min(4).max(30),
  paymentMode: z.string().min(1).max(40).default("UPI"),
  receiptNo: z.string().max(40).optional(),
  status: z.enum(["जमा", "प्रलंबित", "आंशिक"]).optional().default("जमा"),
  notes: z.string().max(500).optional().default(""),
  proofUrl: z.string().max(500).optional().default(""),
});

export const expenseSchema = z.object({
  title: z.string().min(1, "खर्चाचा तपशील आवश्यक आहे").max(200),
  category: z.string().min(1).max(60).default("इतर"),
  amount: positiveAmount,
  date: z.string().min(4).max(30),
  paidByMemberId: z.number().int().positive().nullable().optional(),
  paidByName: z.string().min(1, "कोणी पैसे दिले ते नाव आवश्यक आहे").max(120),
  vendorName: z.string().max(160).optional().default(""),
  paymentMode: z.string().min(1).max(40).default("UPI"),
  receiptNo: z.string().max(50).optional().default(""),
  receiptImageUrl: z.string().max(500).optional().default(""),
  notes: z.string().max(500).optional().default(""),
});

export const mediaSchema = z.object({
  title: z.string().min(1, "शीर्षक आवश्यक आहे").max(200),
  type: z.enum(["photo", "video"]).default("photo"),
  category: z.string().min(1).max(60).default("तिरुपती मंदिर"),
  url: z.string().min(1, "URL किंवा फाईल आवश्यक आहे").max(1000),
  thumbnailUrl: z.string().max(1000).optional().default(""),
  uploadedBy: z.string().max(120).optional().default("यात्रा समूह"),
  caption: z.string().max(500).optional().default(""),
});

export const audioSchema = z.object({
  title: z.string().min(1, "भजनाचे नाव आवश्यक आहे").max(200),
  artist: z.string().max(160).optional().default("भक्तिसंग्रह"),
  category: z.string().max(60).optional().default("सुप्रभातम्"),
  duration: z.string().max(20).optional().default("3:00"),
  audioUrl: z.string().min(1, "ऑडिओ फाईल किंवा URL आवश्यक आहे").max(1000),
  coverUrl: z.string().max(1000).optional().default("/images/audio-cover.jpg"),
  lyricsSnippet: z.string().max(1000).optional().default(""),
});

export const itinerarySchema = z.object({
  dayNumber: z.preprocess((v) => Number(v), z.number().int().min(1).max(30)),
  timeLabel: z.string().min(1).max(60),
  title: z.string().min(1).max(200),
  location: z.string().max(160).optional().default(""),
  description: z.string().max(600).optional().default(""),
  isCompleted: z.boolean().optional().default(false),
  sortOrder: z.number().int().optional().default(0),
});

export const checklistSchema = z.object({
  category: z.string().min(1).max(60).default("कागदपत्रे"),
  label: z.string().min(1).max(200),
  isChecked: z.boolean().optional().default(false),
  assignedTo: z.string().max(120).optional().default("सर्व यात्रेकरू"),
});
