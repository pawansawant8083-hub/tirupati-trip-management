import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  numeric,
} from "drizzle-orm/pg-core";

export const tripSettings = pgTable("trip_settings", {
  id: serial("id").primaryKey(),
  tripName: text("trip_name").notNull(),
  tripNameEn: text("trip_name_en").notNull(),
  subtitle: text("subtitle").notNull(),
  departureLocation: text("departure_location").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  targetBudget: numeric("target_budget", { precision: 12, scale: 2 }).notNull().default("120000"),
  perMemberTarget: numeric("per_member_target", { precision: 12, scale: 2 }).notNull().default("10000"),
  organizerName: text("organizer_name").notNull(),
  organizerPhone: text("organizer_phone").notNull(),
  announcement: text("announcement").notNull(),
  helplineInfo: text("helpline_info").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const members = pgTable("members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull().default("सदस्य"), // आयोजक | खजिनदार | सदस्य | स्वयंसेवक
  phone: text("phone").notNull().default(""),
  emergencyContact: text("emergency_contact").notNull().default(""),
  city: text("city").notNull().default("पुणे"),
  seatNumber: text("seat_number").notNull().default(""),
  avatarColor: text("avatar_color").notNull().default("#C25B00"),
  targetContribution: numeric("target_contribution", { precision: 12, scale: 2 }).notNull().default("10000"),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const deposits = pgTable("deposits", {
  id: serial("id").primaryKey(),
  memberId: integer("member_id").references(() => members.id, { onDelete: "set null" }),
  payerName: text("payer_name").notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  date: text("date").notNull(),
  paymentMode: text("payment_mode").notNull().default("UPI"), // UPI | रोख | बँक ट्रान्सफर
  receiptNo: text("receipt_no").notNull().unique(),
  status: text("status").notNull().default("जमा"), // जमा | प्रलंबित | आंशिक
  notes: text("notes").notNull().default(""),
  proofUrl: text("proof_url").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const expenses = pgTable("expenses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(), // प्रवास | निवास | अन्न व प्रसाद | दर्शन व पूजा | इतर
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  date: text("date").notNull(),
  paidByMemberId: integer("paid_by_member_id").references(() => members.id, { onDelete: "set null" }),
  paidByName: text("paid_by_name").notNull(),
  vendorName: text("vendor_name").notNull().default(""),
  paymentMode: text("payment_mode").notNull().default("UPI"),
  receiptNo: text("receipt_no").notNull().default(""),
  receiptImageUrl: text("receipt_image_url").notNull().default(""),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const mediaItems = pgTable("media_items", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull().default("photo"), // photo | video
  category: text("category").notNull().default("तिरुपती मंदिर"), // तिरुपती मंदिर | पद्मावती देवी | प्रवास | प्रसाद | समूह फोटो
  url: text("url").notNull(),
  thumbnailUrl: text("thumbnail_url").notNull().default(""),
  uploadedBy: text("uploaded_by").notNull().default("यात्रा समूह"),
  caption: text("caption").notNull().default(""),
  likes: integer("likes").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const audioTracks = pgTable("audio_tracks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  artist: text("artist").notNull().default("भक्तिसंग्रह"),
  category: text("category").notNull().default("सुप्रभातम्"), // सुप्रभातम् | स्तोत्र | नामस्मरण | आरती
  duration: text("duration").notNull().default("0:28"),
  audioUrl: text("audio_url").notNull(),
  coverUrl: text("cover_url").notNull().default("/images/audio-cover.jpg"),
  lyricsSnippet: text("lyrics_snippet").notNull().default(""),
  likes: integer("likes").notNull().default(0),
  playCount: integer("play_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const itineraryItems = pgTable("itinerary_items", {
  id: serial("id").primaryKey(),
  dayNumber: integer("day_number").notNull().default(1),
  timeLabel: text("time_label").notNull(),
  title: text("title").notNull(),
  location: text("location").notNull().default(""),
  description: text("description").notNull().default(""),
  isCompleted: boolean("is_completed").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const checklistItems = pgTable("checklist_items", {
  id: serial("id").primaryKey(),
  category: text("category").notNull().default("कागदपत्रे"), // कागदपत्रे | वस्त्रे | औषधे | प्रसाद व साहित्य | इतर
  label: text("label").notNull(),
  isChecked: boolean("is_checked").notNull().default(false),
  assignedTo: text("assigned_to").notNull().default("सर्व यात्रेकरू"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type TripSettings = typeof tripSettings.$inferSelect;
export type Member = typeof members.$inferSelect;
export type Deposit = typeof deposits.$inferSelect;
export type Expense = typeof expenses.$inferSelect;
export type MediaItem = typeof mediaItems.$inferSelect;
export type AudioTrack = typeof audioTracks.$inferSelect;
export type ItineraryItem = typeof itineraryItems.$inferSelect;
export type ChecklistItem = typeof checklistItems.$inferSelect;
