import "dotenv/config";
import { db } from "./index";
import {
  tripSettings,
  members,
  deposits,
  expenses,
  mediaItems,
  audioTracks,
  itineraryItems,
  checklistItems,
} from "./schema";
import { count } from "drizzle-orm";

async function seed() {
  console.log("Seeding Tirupati Balaji Yatra database...");

  // 1. Trip Settings
  const existingSettings = await db.select({ value: count() }).from(tripSettings);
  if ((existingSettings[0]?.value ?? 0) === 0) {
    await db.insert(tripSettings).values({
      tripName: "श्री तिरुपती बालाजी महायात्रा २०२६",
      tripNameEn: "Sri Tirupati Balaji Yatra 2026",
      subtitle: "गोविंदा! गोविंदा! — एकत्रित यात्रा निधी, पावती, स्मृतीदालन आणि भक्तिसंग्रह",
      departureLocation: "पुणे स्टेशन, महाराष्ट्र",
      startDate: "2026-05-14",
      endDate: "2026-05-17",
      targetBudget: "120000",
      perMemberTarget: "10000",
      organizerName: "राजेश देशमुख",
      organizerPhone: "+91 98220 45678",
      announcement:
        "सर्व यात्रेकरूंना विनंती आहे की त्यांनी मूळ आधार कार्ड व TTD दर्शनाच्या पारंपारिक वेशभूषेची (पुरुष: धोतर/कुर्ता-पायजमा, महिला: साडी/सलवार-ओढणी) तयारी ठेवावी. निघण्याची वेळ: १४ मे रात्री ८:०० वाजता.",
      helplineInfo: "TTD हेल्पलाइन: 0877-2277777 | आयोजक: +91 98220 45678 | रुग्णवाहिका: 108",
    });
  }

  // 2. Members
  const existingMembers = await db.select().from(members);
  let memberList = existingMembers;
  if (existingMembers.length === 0) {
    memberList = await db
      .insert(members)
      .values([
        {
          name: "राजेश देशमुख",
          role: "आयोजक",
          phone: "9822045678",
          emergencyContact: "9822045679",
          city: "पुणे",
          seatNumber: "A1",
          avatarColor: "#B84A00",
          targetContribution: "10000",
          notes: "संपूर्ण यात्रा नियोजन व TTD दर्शन बुकिंग",
        },
        {
          name: "सुनीता कुलकर्णी",
          role: "खजिनदार",
          phone: "9850123456",
          emergencyContact: "9850123457",
          city: "पुणे",
          seatNumber: "A2",
          avatarColor: "#9A6700",
          targetContribution: "10000",
          notes: "निधी संकलन, जमा-खर्च आणि पावती हिशोब",
        },
        {
          name: "महेश पाटील",
          role: "स्वयंसेवक",
          phone: "9765432109",
          emergencyContact: "9765432108",
          city: "सातारा",
          seatNumber: "B1",
          avatarColor: "#15803D",
          targetContribution: "10000",
          notes: "प्रवास व बस व्यवस्थापक",
        },
        {
          name: "प्रिया जोशी",
          role: "सदस्य",
          phone: "9422098765",
          emergencyContact: "9422098764",
          city: "कोल्हापूर",
          seatNumber: "B2",
          avatarColor: "#B45309",
          targetContribution: "10000",
          notes: "भजन आणि महिला समूह समन्वय",
        },
        {
          name: "अनिल सावंत",
          role: "सदस्य",
          phone: "9923456781",
          emergencyContact: "9923456782",
          city: "मुंबई",
          seatNumber: "C1",
          avatarColor: "#7C2D12",
          targetContribution: "10000",
          notes: "छायाचित्रण आणि व्हिडिओ रेकॉर्डिंग",
        },
        {
          name: "कविता गायकवाड",
          role: "सदस्य",
          phone: "9860778899",
          emergencyContact: "9860778800",
          city: "नाशिक",
          seatNumber: "C2",
          avatarColor: "#C2410C",
          targetContribution: "10000",
          notes: "प्रसादाच्या पिशव्या व फळ व्यवस्था",
        },
        {
          name: "विजय भोसले",
          role: "स्वयंसेवक",
          phone: "9604332211",
          emergencyContact: "9604332212",
          city: "सांगली",
          seatNumber: "D1",
          avatarColor: "#854D0E",
          targetContribution: "10000",
          notes: "निवास आणि भोजन समन्वय",
        },
        {
          name: "अंजली पवार",
          role: "सदस्य",
          phone: "9764112233",
          emergencyContact: "9764112234",
          city: "पुणे",
          seatNumber: "D2",
          avatarColor: "#A16207",
          targetContribution: "10000",
          notes: "प्रथमोपचार पेटी सोबत",
        },
        {
          name: "संतोष शिंदे",
          role: "सदस्य",
          phone: "9890554433",
          emergencyContact: "9890554434",
          city: "सोलापूर",
          seatNumber: "E1",
          avatarColor: "#9A3412",
          targetContribution: "10000",
          notes: "",
        },
        {
          name: "मीनाक्षी नाईक",
          role: "सदस्य",
          phone: "9552667788",
          emergencyContact: "9552667789",
          city: "ठाणे",
          seatNumber: "E2",
          avatarColor: "#78350F",
          targetContribution: "10000",
          notes: "",
        },
      ])
      .returning();
  }

  const byName = (name: string) => memberList.find((m) => m.name === name)?.id ?? null;

  // 3. Deposits (जमा रक्कम)
  const existingDeposits = await db.select({ value: count() }).from(deposits);
  if ((existingDeposits[0]?.value ?? 0) === 0) {
    await db.insert(deposits).values([
      {
        memberId: byName("राजेश देशमुख"),
        payerName: "राजेश देशमुख",
        amount: "10000",
        date: "2026-04-02",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-001",
        status: "जमा",
        notes: "संपूर्ण यात्रा निधी जमा (GPay)",
      },
      {
        memberId: byName("सुनीता कुलकर्णी"),
        payerName: "सुनीता कुलकर्णी",
        amount: "10000",
        date: "2026-04-03",
        paymentMode: "बँक ट्रान्सफर",
        receiptNo: "TBY-2026-002",
        status: "जमा",
        notes: "NEFT द्वारे पूर्ण रक्कम जमा",
      },
      {
        memberId: byName("महेश पाटील"),
        payerName: "महेश पाटील",
        amount: "10000",
        date: "2026-04-05",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-003",
        status: "जमा",
        notes: "PhonePe ट्रान्सफर",
      },
      {
        memberId: byName("प्रिया जोशी"),
        payerName: "प्रिया जोशी",
        amount: "10000",
        date: "2026-04-07",
        paymentMode: "रोख",
        receiptNo: "TBY-2026-004",
        status: "जमा",
        notes: "सुनीताताईंकडे रोख जमा",
      },
      {
        memberId: byName("अनिल सावंत"),
        payerName: "अनिल सावंत",
        amount: "10000",
        date: "2026-04-10",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-005",
        status: "जमा",
        notes: "संपूर्ण निधी जमा",
      },
      {
        memberId: byName("कविता गायकवाड"),
        payerName: "कविता गायकवाड",
        amount: "7000",
        date: "2026-04-12",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-006",
        status: "आंशिक",
        notes: "पहिला हप्ता जमा, ₹3,000 बाकी",
      },
      {
        memberId: byName("विजय भोसले"),
        payerName: "विजय भोसले",
        amount: "10000",
        date: "2026-04-14",
        paymentMode: "बँक ट्रान्सफर",
        receiptNo: "TBY-2026-007",
        status: "जमा",
        notes: "पूर्ण रक्कम प्राप्त",
      },
      {
        memberId: byName("अंजली पवार"),
        payerName: "अंजली पवार",
        amount: "10000",
        date: "2026-04-16",
        paymentMode: "रोख",
        receiptNo: "TBY-2026-008",
        status: "जमा",
        notes: "रोख पावती दिली",
      },
      {
        memberId: byName("संतोष शिंदे"),
        payerName: "संतोष शिंदे",
        amount: "5000",
        date: "2026-04-18",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-009",
        status: "आंशिक",
        notes: "अर्धी रक्कम जमा, बाकी ₹5,000",
      },
      {
        memberId: byName("मीनाक्षी नाईक"),
        payerName: "मीनाक्षी नाईक",
        amount: "10000",
        date: "2026-04-20",
        paymentMode: "UPI",
        receiptNo: "TBY-2026-010",
        status: "जमा",
        notes: "संपूर्ण यात्रा वर्गणी जमा",
      },
    ]);
  }

  // 4. Expenses (खर्च)
  const existingExpenses = await db.select({ value: count() }).from(expenses);
  if ((existingExpenses[0]?.value ?? 0) === 0) {
    await db.insert(expenses).values([
      {
        title: "AC ट्रॅव्हलर बस बुकिंग (आगाऊ रक्कम)",
        category: "प्रवास",
        amount: "24000",
        date: "2026-04-06",
        paidByMemberId: byName("राजेश देशमुख"),
        paidByName: "राजेश देशमुख",
        vendorName: "श्री स्वामी समर्थ ट्रॅव्हल्स, पुणे",
        paymentMode: "बँक ट्रान्सफर",
        receiptNo: "EXP-2026-01",
        receiptImageUrl: "/images/yatra-journey.jpg",
        notes: "पुणे - तिरुपती - पुणे संपूर्ण प्रवास (५०% आगाऊ)",
      },
      {
        title: "TTD विशेष प्रवेश दर्शन तिकीट (₹300 × १०)",
        category: "दर्शन व पूजा",
        amount: "3000",
        date: "2026-04-08",
        paidByMemberId: byName("सुनीता कुलकर्णी"),
        paidByName: "सुनीता कुलकर्णी",
        vendorName: "TTD Official Portal",
        paymentMode: "UPI",
        receiptNo: "EXP-2026-02",
        receiptImageUrl: "/images/tirupati-hero.jpg",
        notes: "१५ मे सकाळी ११:०० वाजेचा स्लॉट",
      },
      {
        title: "तिरुपती निवास — ३ डिलक्स खोल्या (२ रात्री)",
        category: "निवास",
        amount: "16500",
        date: "2026-04-11",
        paidByMemberId: byName("विजय भोसले"),
        paidByName: "विजय भोसले",
        vendorName: "सप्तगिरी रेसिडेन्सी, तिरुपती",
        paymentMode: "UPI",
        receiptNo: "EXP-2026-03",
        receiptImageUrl: "/images/padmavathi-temple.jpg",
        notes: "चेक-इन १५ मे सकाळी ७:०० वाजता",
      },
      {
        title: "श्री व्यंकटेश्वर लाडू प्रसाद बुकिंग (३० लाडू)",
        category: "अन्न व प्रसाद",
        amount: "2500",
        date: "2026-04-13",
        paidByMemberId: byName("कविता गायकवाड"),
        paidByName: "कविता गायकवाड",
        vendorName: "TTD लाडू प्रसाद काउंटर",
        paymentMode: "रोख",
        receiptNo: "EXP-2026-04",
        receiptImageUrl: "/images/tirupati-laddu.jpg",
        notes: "प्रत्येक कुटुंबासाठी अतिरिक्त लाडू व कापडी पिशव्या",
      },
      {
        title: "प्रवासातील नाष्टा व फळांची खरेदी",
        category: "अन्न व प्रसाद",
        amount: "3800",
        date: "2026-04-17",
        paidByMemberId: byName("प्रिया जोशी"),
        paidByName: "प्रिया जोशी",
        vendorName: "महालक्ष्मी ड्रायफ्रूट्स व फळे",
        paymentMode: "रोख",
        receiptNo: "EXP-2026-05",
        receiptImageUrl: "",
        notes: "सफरचंद, केळी, चिवडा, बिस्किटे व पाणी बाटल्या",
      },
      {
        title: "पद्मावती देवी व कालहस्ती अभिषेक तिकीट",
        category: "दर्शन व पूजा",
        amount: "4200",
        date: "2026-04-19",
        paidByMemberId: byName("महेश पाटील"),
        paidByName: "महेश पाटील",
        vendorName: "श्री पद्मावती देवस्थान",
        paymentMode: "UPI",
        receiptNo: "EXP-2026-06",
        receiptImageUrl: "/images/temple-lamps.jpg",
        notes: "सामूहिक अर्चना व कुंकुमार्चन साहित्य",
      },
      {
        title: "प्रथमोपचार औषधे व यात्रा बॅच प्रिंटिंग",
        category: "इतर",
        amount: "1850",
        date: "2026-04-21",
        paidByMemberId: byName("अंजली पवार"),
        paidByName: "अंजली पवार",
        vendorName: "सिद्धिविनायक मेडिकल व प्रिंट्स",
        paymentMode: "UPI",
        receiptNo: "EXP-2026-07",
        receiptImageUrl: "",
        notes: "यात्रेकरू ओळखपत्र, रिबन आणि प्रथमोपचार साहित्य",
      },
    ]);
  }

  // 5. Media Gallery (Photos & Videos)
  const existingMedia = await db.select({ value: count() }).from(mediaItems);
  if ((existingMedia[0]?.value ?? 0) === 0) {
    await db.insert(mediaItems).values([
      {
        title: "तिरूमला सुवर्ण गोपुरम — प्रभात दर्शन",
        type: "photo",
        category: "तिरुपती मंदिर",
        url: "/images/tirupati-hero.jpg",
        thumbnailUrl: "/images/tirupati-hero.jpg",
        uploadedBy: "राजेश देशमुख",
        caption: "सप्तगिरी डोंगररांगांमध्ये उगवत्या सूर्याच्या किरणांनी न्हाऊन निघालेले सुवर्ण गोपुरम.",
        likes: 24,
      },
      {
        title: "श्री व्यंकटेश्वर महाप्रसाद लाडू",
        type: "photo",
        category: "प्रसाद",
        url: "/images/tirupati-laddu.jpg",
        thumbnailUrl: "/images/tirupati-laddu.jpg",
        uploadedBy: "कविता गायकवाड",
        caption: "झेंडूची फुले आणि तुपाच्या दिव्यांसह सजवलेला तिरुपती बालाजीचा पवित्र लाडू प्रसाद.",
        likes: 31,
      },
      {
        title: "मंदिर प्रांगणातील दीपमाळ व पुष्पसजावट",
        type: "photo",
        category: "तिरुपती मंदिर",
        url: "/images/temple-lamps.jpg",
        thumbnailUrl: "/images/temple-lamps.jpg",
        uploadedBy: "अनिल सावंत",
        caption: "पहाटेच्या काकड आरतीपूर्वी प्रज्वलित केलेले पितळी दिवे व सुगंधी मोगऱ्याचे हार.",
        likes: 19,
      },
      {
        title: "सप्तगिरी पायरी मार्ग (अलिपिरी मेट्टू)",
        type: "photo",
        category: "प्रवास",
        url: "/images/seven-hills-path.jpg",
        thumbnailUrl: "/images/seven-hills-path.jpg",
        uploadedBy: "महेश पाटील",
        caption: "धुक्यात हरवलेला शांत आणि भक्तिमय सप्तगिरीचा डोंगरी प्रवास मार्ग.",
        likes: 22,
      },
      {
        title: "पद्मावती देवी मंदिर व पवित्र पुष्करिणी",
        type: "photo",
        category: "पद्मावती देवी",
        url: "/images/padmavathi-temple.jpg",
        thumbnailUrl: "/images/padmavathi-temple.jpg",
        uploadedBy: "प्रिया जोशी",
        caption: "सकाळच्या शांत पाण्यात मंदिराचे मनोहारी प्रतिबिंब व उमललेली कमळे.",
        likes: 27,
      },
      {
        title: "आनंदी यात्रेकरू समूह — मंदिर प्रांगण",
        type: "photo",
        category: "समूह फोटो",
        url: "/images/group-pilgrimage.jpg",
        thumbnailUrl: "/images/group-pilgrimage.jpg",
        uploadedBy: "सुनीता कुलकर्णी",
        caption: "पारंपारिक वेशभूषेत दर्शनासाठी निघालेला आपला सर्व यात्रेकरू परिवार.",
        likes: 35,
      },
      {
        title: "डोंगरावरील पवित्र मंदिराचे विहंगम दृश्य (व्हिडिओ)",
        type: "video",
        category: "तिरुपती मंदिर",
        url: "https://videos.pexels.com/video-files/32468761/13847169_3840_2160_50fps.mp4",
        thumbnailUrl: "https://images.pexels.com/videos/32468761/4k-aerial-footage-4k-footage-full-hd-hindu-mandir-on-hill-32468761.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
        uploadedBy: "अनिल सावंत",
        caption: "निसर्गरम्य डोंगररांगेतील पवित्र मंदिराचे एरियल ड्रोन दृश्य.",
        likes: 18,
      },
      {
        title: "पहाटेच्या शांत डोंगररांगेतील प्रवास व्हिडिओ",
        type: "video",
        category: "प्रवास",
        url: "https://videos.pexels.com/video-files/39828162/16987278_3840_2160_60fps.mp4",
        thumbnailUrl: "https://images.pexels.com/videos/39828162/pexels-photo-39828162.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
        uploadedBy: "महेश पाटील",
        caption: "तिरूमला घाटाच्या वाटेवरील पहाटेचे विलोभनीय दर्शन.",
        likes: 14,
      },
    ]);
  }

  // 6. Audio Tracks (Bhajans & Mantras)
  const existingAudio = await db.select({ value: count() }).from(audioTracks);
  if ((existingAudio[0]?.value ?? 0) === 0) {
    await db.insert(audioTracks).values([
      {
        title: "श्री व्यंकटेश्वर सुप्रभातम् (प्रभात ध्वनी)",
        artist: "तिरूमला भक्तिसंग्रह • राग मोहनम्",
        category: "सुप्रभातम्",
        duration: "0:28",
        audioUrl: "/audio/suprabhatam-ambience.wav",
        coverUrl: "/images/tirupati-hero.jpg",
        lyricsSnippet:
          "कौसल्या सुप्रजा राम पूर्वा सन्ध्या प्रवर्तते। उत्तिष्ठ नरशार्दूल कर्तव्यं दैवमाह्निकम्॥",
        likes: 42,
        playCount: 118,
      },
      {
        title: "गोविंदा नामस्मरण व बासरी सूर",
        artist: "सप्तगिरी संगीत मंडळ • तानपुरा व घंटानाद",
        category: "नामस्मरण",
        duration: "0:26",
        audioUrl: "/audio/govinda-namalu.wav",
        coverUrl: "/images/audio-cover.jpg",
        lyricsSnippet:
          "गोविंदा गोविंदा... श्रीनिवासा गोविंदा... तिरुपती गिरीवासा गोविंदा!",
        likes: 56,
        playCount: 164,
      },
      {
        title: "श्री व्यंकटेश्वर स्तोत्र धून",
        artist: "भक्तिसंग्रह • राग हंसध्वनी",
        category: "स्तोत्र",
        duration: "0:28",
        audioUrl: "/audio/venkateswara-stotram.wav",
        coverUrl: "/images/padmavathi-temple.jpg",
        lyricsSnippet:
          "कमला कुच चूचुक कुंकुमतो नियतारुणितातुल नीलतनो। कमलायतलोचन लोकपते विजयी भव व्यंकटशैलपते॥",
        likes: 38,
        playCount: 95,
      },
      {
        title: "तिरूमला सायंकालीन आरती व घंटानाद",
        artist: "मंदिर प्रांगण ध्वनी • पवित्र आरती",
        category: "आरती",
        duration: "0:24",
        audioUrl: "/audio/temple-aarti-bells.wav",
        coverUrl: "/images/temple-lamps.jpg",
        lyricsSnippet:
          "ॐ नमो व्यंकटेशाय कामितार्थ प्रदायिने। प्रणत क्लेशनाशाय गोविंदाय नमो नमः॥",
        likes: 47,
        playCount: 129,
      },
    ]);
  }

  // 7. Itinerary Items (प्रवास वेळापत्रक)
  const existingItinerary = await db.select({ value: count() }).from(itineraryItems);
  if ((existingItinerary[0]?.value ?? 0) === 0) {
    await db.insert(itineraryItems).values([
      {
        dayNumber: 1,
        timeLabel: "रात्री ८:०० वा.",
        title: "पुणे येथून तिरुपतीसाठी प्रस्थान",
        location: "पुणे स्टेशन परिसर",
        description: "सर्व यात्रेकरूंची हजेरी, सामानाची व्यवस्था व सामूहिक प्रार्थनेने प्रवासास सुरुवात.",
        isCompleted: false,
        sortOrder: 1,
      },
      {
        dayNumber: 2,
        timeLabel: "सकाळी ७:३० वा.",
        title: "तिरुपती आगमन व हॉटेल चेक-इन",
        location: "सप्तगिरी रेसिडेन्सी, तिरुपती",
        description: "फ्रेश होणे, सकाळचा नाष्टा व पारंपारिक वेशभूषा परिधान करणे.",
        isCompleted: false,
        sortOrder: 2,
      },
      {
        dayNumber: 2,
        timeLabel: "सकाळी ९:३० वा.",
        title: "तिरूमला डोंगर चढण व श्री वराहस्वामी दर्शन",
        location: "तिरूमला पुष्करिणी काठ",
        description: "बालाजीच्या दर्शनापूर्वी परंपरेनुसार श्री वराहस्वामींचे दर्शन व केश अर्पण (ज्यांना हवे आहे त्यांच्यासाठी).",
        isCompleted: false,
        sortOrder: 3,
      },
      {
        dayNumber: 2,
        timeLabel: "सकाळी ११:०० वा.",
        title: "श्री व्यंकटेश्वर मुख्य दर्शन (₹300 तिकीट)",
        location: "सुपथम प्रवेशद्वार, तिरूमला",
        description: "मुख्य दर्शन पूर्ण झाल्यानंतर लाडू प्रसाद काउंटरवरून सामूहिक प्रसाद घेणे.",
        isCompleted: false,
        sortOrder: 4,
      },
      {
        dayNumber: 3,
        timeLabel: "सकाळी ८:०० वा.",
        title: "पद्मावती अम्मावारी मंदिर दर्शन",
        location: "तिरुचनूर, तिरुपती",
        description: "पद्मावती देवीचे दर्शन आणि कुंकुमार्चन पूजा.",
        isCompleted: false,
        sortOrder: 5,
      },
      {
        dayNumber: 3,
        timeLabel: "दुपारी १:०० वा.",
        title: "श्री कालहस्ती मंदिर व गोविंदराजस्वामी दर्शन",
        location: "श्रीकालहस्ती",
        description: "पवित्र वायुलिंग दर्शन आणि दुपारचे महाभोजन.",
        isCompleted: false,
        sortOrder: 6,
      },
      {
        dayNumber: 4,
        timeLabel: "दुपारी १२:०० वा.",
        title: "पुणे येथे सुखरूप परतीचे आगमन",
        location: "पुणे स्टेशन",
        description: "लाडू प्रसाद वाटप आणि गोविंदाच्या जयघोषात यात्रेची सांगता.",
        isCompleted: false,
        sortOrder: 7,
      },
    ]);
  }

  // 8. Checklist Items (प्रवास तयारी यादी)
  const existingChecklist = await db.select({ value: count() }).from(checklistItems);
  if ((existingChecklist[0]?.value ?? 0) === 0) {
    await db.insert(checklistItems).values([
      {
        category: "कागदपत्रे",
        label: "मूळ आधार कार्ड (सर्व यात्रेकरूंसाठी अनिवार्य)",
        isChecked: true,
        assignedTo: "सर्व यात्रेकरू",
      },
      {
        category: "कागदपत्रे",
        label: "TTD दर्शन तिकिटाची प्रिंटआउट प्रत",
        isChecked: true,
        assignedTo: "राजेश देशमुख",
      },
      {
        category: "वस्त्रे",
        label: "पारंपारिक वेशभूषा (धोतर/कुर्ता किंवा साडी/सलवार-ओढणी)",
        isChecked: false,
        assignedTo: "सर्व यात्रेकरू",
      },
      {
        category: "औषधे",
        label: "प्रथमोपचार पेटी, डोकेदुखी व उलटीच्या गोळ्या",
        isChecked: true,
        assignedTo: "अंजली पवार",
      },
      {
        category: "प्रसाद व साहित्य",
        label: "लाडू प्रसादासाठी कापडी पिशव्या व हळद-कुंकू",
        isChecked: false,
        assignedTo: "कविता गायकवाड",
      },
      {
        category: "इतर",
        label: "पावर बँक, मोबाईल चार्जर व पाण्याची बाटली",
        isChecked: false,
        assignedTo: "सर्व यात्रेकरू",
      },
      {
        category: "प्रसाद व साहित्य",
        label: "भजनाची पुस्तिका व टाळ / झांज",
        isChecked: false,
        assignedTo: "प्रिया जोशी",
      },
    ]);
  }

  console.log("Seed completed successfully!");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
