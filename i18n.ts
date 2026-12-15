export type Lang = "mr" | "en";

export const UI_TEXT = {
  brand: { mr: "तिरुपती बालाजी यात्रा", en: "Tirupati Balaji Yatra" },
  invocation: { mr: "ॐ श्री व्यंकटेशाय नमः", en: "Om Sri Venkateshaya Namah" },
  nav: {
    overview: { mr: "मुख्यपृष्ठ", en: "Overview" },
    deposits: { mr: "जमा रक्कम", en: "Deposits" },
    expenses: { mr: "खर्च", en: "Expenses" },
    receipts: { mr: "पावती", en: "Receipts" },
    gallery: { mr: "फोटो व व्हिडिओ", en: "Media" },
    members: { mr: "यात्रेकरू", en: "Members" },
    audio: { mr: "भक्तिसंग्रह", en: "Audio" },
    itinerary: { mr: "नियोजन", en: "Itinerary" },
  },
  kpis: {
    collected: { mr: "एकूण जमा रक्कम", en: "Total Collected" },
    spent: { mr: "एकूण खर्च", en: "Total Expenses" },
    balance: { mr: "उर्वरित शिल्लक", en: "Remaining Balance" },
    members: { mr: "एकूण यात्रेकरू", en: "Total Members" },
    target: { mr: "एकूण लक्ष्य", en: "Target" },
    perPersonShare: { mr: "प्रति व्यक्ती खर्च", en: "Per Person Share" },
  },
  actions: {
    addDeposit: { mr: "नवीन जमा रक्कम", en: "Add Deposit" },
    addExpense: { mr: "नवीन खर्च", en: "Add Expense" },
    addMember: { mr: "नवीन यात्रेकरू", en: "Add Member" },
    uploadMedia: { mr: "फोटो / व्हिडिओ जोडा", en: "Add Photo / Video" },
    addAudio: { mr: "भजन / ऑडिओ जोडा", en: "Add Audio Track" },
    viewReceipt: { mr: "पावती पहा", en: "View Receipt" },
    print: { mr: "प्रिंट करा", en: "Print" },
    exportCsv: { mr: "CSV डाउनलोड", en: "Export CSV" },
    settings: { mr: "यात्रा सेटिंग्ज", en: "Trip Settings" },
    save: { mr: "जतन करा", en: "Save" },
    cancel: { mr: "रद्द करा", en: "Cancel" },
    edit: { mr: "संपादित करा", en: "Edit" },
    delete: { mr: "हटवा", en: "Delete" },
    search: { mr: "शोधा...", en: "Search..." },
    all: { mr: "सर्व", en: "All" },
    close: { mr: "बंद करा", en: "Close" },
  },
} as const;

export const EXPENSE_CATEGORIES = [
  "प्रवास",
  "निवास",
  "अन्न व प्रसाद",
  "दर्शन व पूजा",
  "इतर",
] as const;

export const EXPENSE_CATEGORY_EN: Record<string, string> = {
  "प्रवास": "Travel",
  "निवास": "Stay",
  "अन्न व प्रसाद": "Food & Prasad",
  "दर्शन व पूजा": "Darshan & Pooja",
  "इतर": "Misc",
};

export const EXPENSE_COLORS: Record<string, string> = {
  "प्रवास": "#C25B00",
  "निवास": "#D97706",
  "अन्न व प्रसाद": "#15803D",
  "दर्शन व पूजा": "#B45309",
  "इतर": "#7C5E44",
};

export const PAYMENT_MODES = ["UPI", "रोख", "बँक ट्रान्सफर"] as const;

export const MEMBER_ROLES = ["आयोजक", "खजिनदार", "स्वयंसेवक", "सदस्य"] as const;

export const MEDIA_CATEGORIES = [
  "तिरुपती मंदिर",
  "पद्मावती देवी",
  "प्रवास",
  "प्रसाद",
  "समूह फोटो",
] as const;

export const AUDIO_CATEGORIES = [
  "सुप्रभातम्",
  "स्तोत्र",
  "नामस्मरण",
  "आरती",
] as const;

export const CHECKLIST_CATEGORIES = [
  "कागदपत्रे",
  "वस्त्रे",
  "औषधे",
  "प्रसाद व साहित्य",
  "इतर",
] as const;

export const AVATAR_COLORS = [
  "#B84A00",
  "#9A6700",
  "#15803D",
  "#B45309",
  "#7C2D12",
  "#C2410C",
  "#854D0E",
  "#A16207",
];
