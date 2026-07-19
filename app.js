/**
 * Spice Sakhi - AI Digital Financial Literacy Assistant Logic
 * Author: Antigravity Team
 * Built using Vanilla Javascript
 */

// ==========================================
// 1. EXTENDED LOCALIZATION DICTIONARY
// ==========================================
const translations = {
  en: {
    tagline: "Empowering Rural Independence in Digital Banking",
    selectLanguage: "Choose Language:",
    heroBadge: "Spice Money Innovation Lab",
    heroTitle: "Enhancing Independent Banking for Rural India",
    heroText: "Spice Money Adhikaris do incredible work helping rural customers transact daily. However, fear of online scams, lack of visual prompts, and technology anxiety hold customers back from banking independently.",
    heroFocusTitle: "Our Core Focus",
    heroFocusDesc: "This prototype simulates how an AI voice-guided tutor (embedded in WhatsApp, voice portals, or apps) teaches safe UPI PIN handling, balance checking, and scam detection step-by-step.",
    legendVoice: "Interactive Voice Guided",
    legendSimulator: "Simulated Safe ATM Terminal",
    legendFeedback: "Real-Time Metrics Feedback",
    metricsTitle: "My Progress & Impact Metrics",
    metricsLive: "Live Feedback",
    confidenceLabel: "Confidence",
    confidenceTitle: "Independent Competency Score",
    confidenceDesc: "Complete guided practice modules and solve safety checks on this page to boost your score to 100%.",
    modulesCompleted: "Modules Completed",
    adhikariDependency: "Agent (Adhikari) Dependency Indicator",
    dependencyTip: "Goal: Lower this bar by gaining the confidence to perform digital banking transactions yourself.",
    col1Label: "Module 1: Voice AI Guide",
    statusActive: "Interactive",
    chatOnline: "Online & Speaking",
    chatGuidedLessons: "Choose a Guided Lesson:",
    lessonCheckBalance: "How to Check Balance Safely",
    lessonSendPayment: "How to Send UPI Safely",
    lessonQuiz: "Spot the Fraud Quiz",
    speakingLabel: "Speaking...",
    col2Label: "Module 2: Practice sandbox",
    statusPractice: "Safe Sandbox",
    sandboxTitle: "SafePay ATM Simulator",
    sandboxSandbox: "Practice",
    col3Label: "Module 3: Fraud security hub",
    callSimTitle: "Phishing Call Simulator",
    callSimDesc: "Simulate a scam call and test your decision-making.",
    callSimContext: "Scammers often call masquerading as a bank manager or electricity officer, demanding OTPs or UPI PINs. Click below to experience a simulated scam call.",
    btnStartCall: "Launch Scam Call Simulator",
    dosTitle: "Do's and Don'ts Checklist",
    do1Title: "Hide PIN Input",
    do1Desc: "Block the keypad view when entering your UPI or ATM PIN in public spaces.",
    do2Title: "Call National Helpline (1930)",
    do2Desc: "If fraud occurs, dial 1930 within the first 24 hours to block lost funds.",
    dont1Title: "Never Share OTP on Call",
    dont1Desc: "No banking officer or Spice Adhikari will ever request your OTP on a call.",
    dont2Title: "No QR Scans to Receive Funds",
    dont2Desc: "QR codes are scanning tools used ONLY to send money, not to receive money.",
    footerText: "© 2026 Spice Money Digital Literacy Innovation Portal. Developed for enhancing banking confidence.",
    footerPolicy: "Privacy Policy",
    footerTerms: "Terms of Practice",

    // Accessibility Titles
    highContrastBtn: "High Contrast",
    largeTextBtn: "Large Text",
    reducedMotionBtn: "Reduced Motion",

    // Tabs
    tabSakhi: "AI Sakhi",
    tabAcademy: "Academy",
    tabQuiz: "Quiz Game",

    // Voice Panel Headers
    voiceSpeedRate: "Voice Speed:",
    btnSlower: "Slower",
    btnFaster: "Faster",
    btnRepeat: "Repeat",
    btnStop: "Stop",
    chatPlaceholder: "Ask Spice Sakhi in your language...",
    btnSend: "Send",

    // Scam caller dialog labels
    callSimIncoming: "Incoming Call Alert",
    callerName: "⚠️ GOVERNMENT SUBSIDY HELPLINE",
    callerVerified: "Potential Spam Call Alert",
    callRinging: "Ringing... Would you like to accept the call or decline?",
    btnDecline: "Decline",
    btnAccept: "Accept",
    callOpt1Title: "Verify & Share OTP",
    callOpt1Desc: "Tell the caller the OTP code sent to your phone to save your account.",
    callOpt2Title: "Hang Up & Block Caller",
    callOpt2Desc: "Immediately hang up the phone call and mark the caller as a scam spammer.",
    btnDismissCall: "Return to Dashboard",

    // Sandbox Screens i18n
    sbHomeWelcome: "Welcome to SafePay Sandbox",
    sbUpiButton: "UPI Safe Practice",
    sbAtmButton: "ATM Practice Terminal",
    sbQrButton: "Scan QR Code Practice",
    sbBalanceButton: "Balance Inquiry",
    sbStatementButton: "Mini Statement",
    sbUpiPlaceholderName: "Enter Receiver's Name",
    sbUpiPlaceholderId: "Enter UPI ID (e.g. name@okhdfcbank)",
    sbUpiPlaceholderAmount: "Enter Amount (₹)",
    sbUpiFormSubmit: "Verify & Pay Safely",
    sbScanSuccess: "QR Code Scanned Successfully!",
    sbAtmPinLabel: "Enter 4-Digit ATM PIN",
    sbAtmSelectAccount: "Select Account Type",
    sbAtmSavings: "Savings Account",
    sbAtmCurrent: "Current Account",
    sbAtmSelectAmount: "Select Withdrawal Amount",
    sbAtmAmountDispensing: "Dispensing Cash Safely...",
    sbAtmReceiptText: "Do you want a printed transaction receipt?",
    sbAtmRemoveCard: "Please remove your ATM Card to complete the session.",
    sbAtmSuccessTitle: "Withdrawal Complete",
    sbAtmSuccessDetail: "Cash dispensed. Keep your card and receipt safely.",
    sbBalanceResultText: "Your Account Balance is:",
    sbStatementHeader: "Recent Transactions (Statement)",

    // Dynamic Texts inside script
    startGuideBal: "I've started the Safe Balance Check Guide. Follow along in the ATM screen (Module 2) on the right! I will guide you verbally.",
    startGuidePay: "I've started the Safe UPI Payment Guide. Follow along in the ATM screen (Module 2) on the right! Let's scan or enter details.",
    startGuideQuiz: "Let's do the safety check! I've loaded the 'Spot the Fraud Quiz' in the Chat area below.",
    micAcknowledge: "Microphone listening... Ask me any digital banking question or practice digital skills.",
    pinWarningHeader: "⚠️ WARNING: WEAK PIN",
    pinWarningText: "Simple PINs like 1234 or 0000 are extremely easy for fraudsters to guess. Please choose a unique combination of digits.",
    pinSuccessHeader: "🎉 SAFE UPI PIN",
    pinSuccessText: "Excellent! Your PIN looks strong. Remember: Never share this PIN on calls, messages, or write it down.",
    pinTooShort: "PIN must be exactly 4 digits. Please try again.",
    balanceResultText: "Your Account Balance is:",
    paymentResultText: "Payment Sent Safely To:",
    paymentAmountText: "Amount Transacted:",
    paymentReceiverName: "Rajesh Grocery Store",
    merchantPayAction: "Pay Merchant (₹500)"
  },
  hi: {
    tagline: "डिजिटल बैंकिंग में ग्रामीण आत्मनिर्भरता को बढ़ावा देना",
    selectLanguage: "भाषा चुनें:",
    heroBadge: "स्पाइस मनी इनोवेशन लैब",
    heroTitle: "ग्रामीण भारत के लिए स्वतंत्र बैंकिंग को बढ़ावा देना",
    heroText: "स्पाइस मनी अधिकारी ग्रामीण ग्राहकों को दैनिक लेनदेन में मदद करने के लिए अद्भुत काम करते हैं। हालांकि, ऑनलाइन घोटालों का डर, दृश्य संकेतों की कमी और तकनीक का भय उन्हें स्वतंत्र रूप से बैंकिंग करने से रोकता है।",
    heroFocusTitle: "हमारा मुख्य फोकस",
    heroFocusDesc: "यह प्रोटोटाइप दिखाता है कि कैसे एक आवाज-निर्देशित एआई सहायक सुरक्षित यूपीआई पिन दर्ज करना, बैलेंस चेक करना और घोटाले का पता लगाना चरण-दर-चरण सिखाता है।",
    legendVoice: "वॉयस गाइडेड (आवाज निर्देश)",
    legendSimulator: "सिम्युलेटेड सुरक्षित एटीएम",
    legendFeedback: "रियल-टाइम स्कोर फीडबैक",
    metricsTitle: "मेरी प्रगति और प्रभाव स्कोर",
    metricsLive: "लाइव स्कोर",
    confidenceLabel: "आत्मविश्वास",
    confidenceTitle: "आत्मनिर्भर योग्यता स्कोर",
    confidenceDesc: "100% तक स्कोर बढ़ाने के लिए इस पृष्ठ पर निर्देशित अभ्यास मॉड्यूल को पूरा करें और सुरक्षा जांच हल करें।",
    modulesCompleted: "पूरे किए गए मॉड्यूल",
    adhikariDependency: "अधिकारी (एजेंट) पर निर्भरता सूचकांक",
    dependencyTip: "लक्ष्य: डिजिटल बैंकिंग लेनदेन करने का आत्मविश्वास हासिल करके इस बार को नीचे लाएं।",
    col1Label: "मॉड्यूल 1: वॉयस एआई गाइड",
    statusActive: "इंटरैक्टिव",
    chatOnline: "ऑनलाइन और सक्रिय",
    chatGuidedLessons: "एक निर्देशित पाठ चुनें:",
    lessonCheckBalance: "सुरक्षित रूप से बैलेंस कैसे चेक करें",
    lessonSendPayment: "सुरक्षित यूपीआई भुगतान कैसे भेजें",
    lessonQuiz: "धोखाधड़ी पहचान प्रश्नोत्तरी",
    speakingLabel: "बोल रहा है...",
    col2Label: "मॉड्यूल 2: अभ्यास सैंडबॉक्स",
    statusPractice: "सुरक्षित सैंडबॉक्स",
    sandboxTitle: "सेफपे एटीएम सिम्युलेटर",
    sandboxSandbox: "अभ्यास",
    col3Label: "मॉड्यूल 3: धोखाधड़ी सुरक्षा हब",
    callSimTitle: "फ़िशिंग कॉल सिम्युलेटर",
    callSimDesc: "एक नकली कॉल का अनुभव करें और अपने निर्णय का परीक्षण करें।",
    callSimContext: "स्कैमर्स अक्सर बैंक मैनेजर या बिजली अधिकारी बनकर कॉल करते हैं, और ओटीपी या यूपीआई पिन की मांग करते हैं। नकली कॉल का अनुभव करने के लिए नीचे क्लिक करें।",
    btnStartCall: "नकली कॉल सिम्युलेटर शुरू करें",
    dosTitle: "क्या करें और क्या न करें सूची",
    do1Title: "पिन इनपुट छुपाएं",
    do1Desc: "सार्वजनिक स्थानों पर अपना यूपीआई या एटीएम पिन दर्ज करते समय कीपैड को छिपाएं।",
    do2Title: "राष्ट्रीय हेल्पलाइन (1930)",
    do2Desc: "यदि धोखाधड़ी होती है, तो धनराशि को ब्लॉक करने के लिए पहले 24 घंटों के भीतर 1930 डायल करें।",
    dont1Title: "कॉल पर ओटीपी कभी साझा न करें",
    dont1Desc: "कोई भी बैंक अधिकारी या स्पाइस अधिकारी कभी भी कॉल पर आपके ओटीपी की मांग नहीं करेगा।",
    dont2Title: "पैसे प्राप्त करने के लिए क्यूआर स्कैन नहीं",
    dont2Desc: "क्यूआर कोड केवल पैसे भेजने का साधन हैं, पैसे प्राप्त करने के लिए कभी स्कैन न करें।",
    footerText: "© 2026 स्पाइस मनी डिजिटल साक्षरता नवाचार पोर्टल। बैंकिंग आत्मविश्वास बढ़ाने के लिए विकसित।",
    footerPolicy: "गोपनीयता नीति",
    footerTerms: "उपयोग की शर्तें",

    // Accessibility Titles
    highContrastBtn: "उच्च कंट्रास्ट",
    largeTextBtn: "बड़े अक्षर",
    reducedMotionBtn: "कम एनिमेशन",

    // Tabs
    tabSakhi: "एआई सखी",
    tabAcademy: "अकादमी",
    tabQuiz: "प्रश्नोत्तरी खेल",

    // Voice Panel Headers
    voiceSpeedRate: "आवाज गति:",
    btnSlower: "धीमी",
    btnFaster: "तेज",
    btnRepeat: "दोहराएं",
    btnStop: "रोकें",
    chatPlaceholder: "अपनी भाषा में स्पाइस सखी से पूछें...",
    btnSend: "भेजें",

    // Scam caller dialog labels
    callSimIncoming: "आने वाली कॉल अलर्ट",
    callerName: "⚠️ सरकारी सब्सिडी हेल्पलाइन",
    callerVerified: "संभावित धोखाधड़ी कॉल अलर्ट",
    callRinging: "कॉल बज रही है... क्या आप कॉल स्वीकार करना चाहते हैं या अस्वीकार?",
    btnDecline: "अस्वीकार करें",
    btnAccept: "स्वीकार करें",
    callOpt1Title: "सत्यापित करें और ओटीपी साझा करें",
    callOpt1Desc: "अपने खाते को ब्लॉक होने से बचाने के लिए अपने फोन पर आया ओटीपी कॉलर को बताएं।",
    callOpt2Title: "कॉल काटें और नंबर ब्लॉक करें",
    callOpt2Desc: "कॉल तुरंत समाप्त करें और कॉलर को धोखेबाज के रूप में ब्लॉक करें।",
    btnDismissCall: "डैशबोर्ड पर वापस जाएं",

    // Sandbox Screens i18n
    sbHomeWelcome: "सुरक्षित सैंडबॉक्स में आपका स्वागत है",
    sbUpiButton: "यूपीआई सुरक्षित अभ्यास",
    sbAtmButton: "एटीएम अभ्यास टर्मिनल",
    sbQrButton: "क्यूआर कोड स्कैन अभ्यास",
    sbBalanceButton: "खाता शेष जांच",
    sbStatementButton: "मिनी स्टेटमेंट",
    sbUpiPlaceholderName: "प्राप्तकर्ता का नाम दर्ज करें",
    sbUpiPlaceholderId: "यूपीआई आईडी दर्ज करें (जैसे name@okhdfcbank)",
    sbUpiPlaceholderAmount: "राशि दर्ज करें (₹)",
    sbUpiFormSubmit: "सत्यापित करें और भुगतान करें",
    sbScanSuccess: "क्यूआर कोड सफलतापूर्वक स्कैन किया गया!",
    sbAtmPinLabel: "4 अंकों का एटीएम पिन दर्ज करें",
    sbAtmSelectAccount: "खाता प्रकार चुनें",
    sbAtmSavings: "बचत खाता",
    sbAtmCurrent: "चालू खाता",
    sbAtmSelectAmount: "निकासी राशि चुनें",
    sbAtmAmountDispensing: "नकद सुरक्षित रूप से निकाला जा रहा है...",
    sbAtmReceiptText: "क्या आप प्रिंटेड रसीद चाहते हैं?",
    sbAtmRemoveCard: "सत्र पूरा करने के लिए कृपया अपना एटीएम कार्ड निकालें।",
    sbAtmSuccessTitle: "निकासी पूर्ण",
    sbAtmSuccessDetail: "नकद प्राप्त हुआ। अपना कार्ड और रसीद सुरक्षित रखें।",
    sbBalanceResultText: "आपके खाते का शेष राशि है:",
    sbStatementHeader: "हाल के लेनदेन (स्टेटमेंट)",

    // Dynamic Texts inside script
    startGuideBal: "मैंने सुरक्षित बैलेंस चेक गाइड शुरू कर दिया है। दाईं ओर एटीएम स्क्रीन (मॉड्यूल 2) पर चलें! मैं आपकी सहायता करूंगी।",
    startGuidePay: "मैंने सुरक्षित यूपीआई भुगतान गाइड शुरू कर दिया है। दाईं ओर एटीएम स्क्रीन (मॉड्यूल 2) पर चलें! विवरण दर्ज करें।",
    startGuideQuiz: "आइए सुरक्षा जांच करें! मैंने नीचे चैट क्षेत्र में 'धोखाधड़ी पहचान प्रश्नोत्तरी' लोड की है।",
    micAcknowledge: "माइक्रोफ़ोन सुन रहा है... स्पाइस सखी से कोई भी प्रश्न पूछें या कौशल का अभ्यास करें।",
    pinWarningHeader: "⚠️ चेतावनी: कमजोर पिन",
    pinWarningText: "1234 या 0000 जैसे साधारण पिन का अनुमान लगाना बेहद आसान है। कृपया अंकों का एक अनूठा संयोजन चुनें।",
    pinSuccessHeader: "🎉 सुरक्षित यूपीआई पिन",
    pinSuccessText: "बहुत बढ़िया! आपका पिन मजबूत दिख रहा है। याद रखें: इसे कभी भी कॉल, संदेश पर साझा न करें।",
    pinTooShort: "पिन ठीक 4 अंकों का होना चाहिए। कृपया पुनः प्रयास करें।",
    balanceResultText: "आपके खाते का शेष (बैलेंस) है:",
    paymentResultText: "भुगतान सफलतापूर्वक भेजा गया:",
    paymentAmountText: "लेनदेन राशि:",
    paymentReceiverName: "राजेश किराना स्टोर",
    merchantPayAction: "दुकानदार को भुगतान करें (₹500)"
  },
  bn: {
    tagline: "ডিজিটাল ব্যাঙ্কিংয়ে গ্রামীণ আত্মনির্ভরশীলতা বৃদ্ধি করা",
    selectLanguage: "ভাষা নির্বাচন করুন:",
    heroBadge: "স্পাইস মানি ইনোভেশন ল্যাব",
    heroTitle: "গ্রামীণ ভারতের জন্য স্বাধীন ব্যাঙ্কিংয়ের বিকাশ",
    heroText: "স্পাইস মানি অধিকারীরা গ্রামীণ গ্রাহকদের প্রতিদিনের লেনদেনে সহায়তা করার জন্য দারুণ কাজ করেন। তবে, অনলাইন প্রতারণার ভয়, দৃশ্যমান নির্দেশের অভাব এবং প্রযুক্তির ভয় তাদের স্বাধীনভাবে ব্যাঙ্কিং করতে বাধা দেয়।",
    heroFocusTitle: "আমাদের মূল লক্ষ্য",
    heroFocusDesc: "এই প্রোটোটাইপটি দেখায় কীভাবে একটি ভয়েস-নির্দেশিত এআই সহকারী নিরাপদ ইউপিআই পিন প্রবেশ করানো, ব্যালেন্স পরীক্ষা এবং প্রতারণা সনাক্তকরণ ধাপে ধাপে শেখায়।",
    legendVoice: "ভয়েস গাইডেড (কন্ঠ নির্দেশ)",
    legendSimulator: "সিমুলেটেড নিরাপদ এটিএম",
    legendFeedback: "রিয়েল-টাইম স্কোর ফিডব্যাক",
    metricsTitle: "আমার অগ্রগতি এবং প্রভাব স্কোর",
    metricsLive: "লাইভ স্কোর",
    confidenceLabel: "আত্মবিশ্বাস",
    confidenceTitle: "আত্মনির্ভরশীলতা যোগ্যতা স্কোর",
    confidenceDesc: "১০০% স্কোর বাড়াতে এই পৃষ্ঠায় নির্দেশিত অনুশীলন মডিউলটি সম্পূর্ণ করুন এবং সুরক্ষা পরীক্ষা সমাধান করুন।",
    modulesCompleted: "সম্পূর্ণ মডিউল",
    adhikariDependency: "অফিসার (এজেন্ট) নির্ভরতা সূচক",
    dependencyTip: "লক্ষ্য: ডিজিটাল ব্যাঙ্কিং লেনদেন করার আত্মবিশ্বাস অর্জন করে এই বারটি নিচে নামান।",
    col1Label: "মডিউল ১: ভয়েস এআই গাইড",
    statusActive: "ইন্টারেক্টিভ",
    chatOnline: "অনলাইন ও সক্রিয়",
    chatGuidedLessons: "একটি নির্দেশিত পাঠ চয়ন করুন:",
    lessonCheckBalance: "নিরাপদে ব্যালেন্স কীভাবে চেক করবেন",
    lessonSendPayment: "নিরাপদ ইউপিআই পেমেন্ট কীভাবে পাঠাবেন",
    lessonQuiz: "প্রতারণা সনাক্তকরণ কুইজ",
    speakingLabel: "কথা বলছে...",
    col2Label: "মডিউল ২: অনুশীলন স্যান্ডবক্স",
    statusPractice: "নিরাপদ স্যান্ডবক্স",
    sandboxTitle: "সেফপে এটিএম সিমুলেটর",
    sandboxSandbox: "অনুশীলন",
    col3Label: "মডিউল ৩: প্রতারণা প্রতিরোধ হাব",
    callSimTitle: "ফিশিং কল সিমুলেটর",
    callSimDesc: "একটি জাল কলের অভিজ্ঞতা নিন এবং আপনার সিদ্ধান্তের পরীক্ষা নিন।",
    callSimContext: "প্রতারকেরা প্রায়ই ব্যাংক ম্যানেজার সেজে কল করে ওটিপি বা ইউপিআই পিন দাবি করে। একটি নকল কলের অভিজ্ঞতা নিতে নিচে ক্লিক করুন।",
    btnStartCall: "নকল কল সিমুলেটর শুরু করুন",
    dosTitle: "করণীয় এবং বর্জনীয় তালিকা",
    do1Title: "পিন ইনপুট আড়াল করুন",
    do1Desc: "পাবলিক জায়গায় আপনার ইউপিআই বা এটিএম পিন দেওয়ার সময় কিপ্যাডটি ঢেকে রাখুন।",
    do2Title: "জাতীয় হেল্পলাইন (১৯৩০)",
    do2Desc: "প্রতারণা ঘটলে, তহবিল ব্লক করতে প্রথম ২৪ ঘণ্টার মধ্যে ১৯৩০ নম্বরে ডায়াল করুন।",
    dont1Title: "কলে ওটিপি শেয়ার করবেন না",
    dont1Desc: "কোনো ব্যাংক কর্মকর্তা বা স্পাইস অধিকারী কখনোই ফোনে ওটিপি চাইবেন না।",
    dont2Title: "টাকা পেতে কিউআর স্ক্যান করবেন না",
    dont2Desc: "কিউআর কোড কেবল টাকা পাঠানোর জন্য ব্যবহৃত হয়, টাকা পাওয়ার জন্য স্ক্যান করবেন না।",
    footerText: "© 2026 স্পাইস মানি ডিজিটাল স্বাক্ষরতা উদ্ভাবন পোর্টাল। ব্যাঙ্কিং আত্মবিশ্বাস বাড়াতে উন্নত।",
    footerPolicy: "গোপনীয়তা নীতি",
    footerTerms: "ব্যবহারের শর্তাবলী",

    // Accessibility Titles
    highContrastBtn: "উচ্চ বৈসাদৃশ্য",
    largeTextBtn: "বড় টেক্সট",
    reducedMotionBtn: "হ্রাস গতি",

    // Tabs
    tabSakhi: "এআই সখী",
    tabAcademy: "একাডেমি",
    tabQuiz: "কুইজ খেলা",

    // Voice Panel Headers
    voiceSpeedRate: "ভয়েস গতি:",
    btnSlower: "ধীর",
    btnFaster: "দ্রুত",
    btnRepeat: "পুনরাবৃত্তি",
    btnStop: "থামুন",
    chatPlaceholder: "আপনার ভাষায় স্পাইস সখীকে জিজ্ঞাসা করুন...",
    btnSend: "পাঠান",

    // Scam caller dialog labels
    callSimIncoming: "ইনকামিং কল অ্যালার্ট",
    callerName: "⚠️ সরকারি ভর্তুকি হেল্পলাইন",
    callerVerified: "সম্ভাব্য প্রতারণা কল অ্যালার্ট",
    callRinging: "কল বাজছে... আপনি কি কলটি গ্রহণ করতে চান নাকি প্রত্যাখ্যান করতে চান?",
    btnDecline: "প্রত্যাখ্যান করুন",
    btnAccept: "গ্রহণ করুন",
    callOpt1Title: "যাচাই করুন এবং ওটিপি শেয়ার করুন",
    callOpt1Desc: "আপনার অ্যাকাউন্ট ব্লক হওয়া থেকে বাঁচাতে আপনার ফোনে আসা ওটিপি কলারকে জানান।",
    callOpt2Title: "কল কেটে দিন এবং নম্বর ব্লক করুন",
    callOpt2Desc: "কল অবিলম্বে শেষ করুন এবং কলারকে প্রতারক হিসেবে ব্লক করুন।",
    btnDismissCall: "ড্যাশবোর্ডে ফিরে যান",

    // Sandbox Screens i18n
    sbHomeWelcome: "নিরাপদ স্যান্ডবক্সে স্বাগতম",
    sbUpiButton: "ইউপিআই নিরাপদ অনুশীলন",
    sbAtmButton: "এটিএম অনুশীলন টার্মিনাল",
    sbQrButton: "কিউআর কোড স্ক্যান অনুশীলন",
    sbBalanceButton: "ব্যালেন্স চেক",
    sbStatementButton: "মিনি স্টেটমেন্ট",
    sbUpiPlaceholderName: "প্রাপকের নাম লিখুন",
    sbUpiPlaceholderId: "ইউপিআই আইডি লিখুন (উদাঃ name@okhdfcbank)",
    sbUpiPlaceholderAmount: "পরিমাণ লিখুন (₹)",
    sbUpiFormSubmit: "যাচাই করুন এবং নিরাপদে পেমেন্ট করুন",
    sbScanSuccess: "কিউআর কোড সফলভাবে স্ক্যান করা হয়েছে!",
    sbAtmPinLabel: "৪ সংখ্যার এটিএম পিন লিখুন",
    sbAtmSelectAccount: "অ্যাকাউন্টের ধরন নির্বাচন করুন",
    sbAtmSavings: "সঞ্চয়ী অ্যাকাউন্ট",
    sbAtmCurrent: "চলতি অ্যাকাউন্ট",
    sbAtmSelectAmount: "উত্তোলনের পরিমাণ চয়ন করুন",
    sbAtmAmountDispensing: "নিরাপদে নগদ টাকা বের হচ্ছে...",
    sbAtmReceiptText: "আপনি কি একটি প্রিন্টেড রসিদ চান?",
    sbAtmRemoveCard: "দয়া করে এটিএম কার্ডটি বের করুন সেশন শেষ করতে।",
    sbAtmSuccessTitle: "উত্তোলন সম্পূর্ণ",
    sbAtmSuccessDetail: "নগদ টাকা বের হয়েছে। আপনার কার্ড ও রসিদ নিরাপদে রাখুন।",
    sbBalanceResultText: "আপনার অ্যাকাউন্টের ব্যালেন্স হলো:",
    sbStatementHeader: "সাম্প্রতিক লেনদেন (স্টেটমেন্ট)",

    // Dynamic Texts inside script
    startGuideBal: "আমি নিরাপদ ব্যালেন্স চেক গাইড শুরু করেছি। ডানদিকের এটিএম স্ক্রীন (মডিউল ২) অনুসরণ করুন! আমি আপনাকে গাইড করব।",
    startGuidePay: "আমি নিরাপদ ইউপিআই পেমেন্ট গাইড শুরু করেছি। ডানদিকের এটিএম স্ক্রীন (মডিউল ২) অনুসরণ করুন! বিবরণ লিখুন।",
    startGuideQuiz: "চলুন নিরাপত্তা পরীক্ষা করি! আমি নিচের চ্যাট বক্সে 'প্রতারণা সনাক্তকরণ কুইজ' লোড করেছি।",
    micAcknowledge: "মাইক্রোফোন শুনছে... আমাকে যেকোনো ডিজিটাল ব্যাংকিং প্রশ্ন জিজ্ঞাসা করুন।",
    pinWarningHeader: "⚠️ সতর্কতা: দুর্বল পিন",
    pinWarningText: "১২৩৪ বা ০০০০ এর মতো সাধারণ পিন অনুমান করা অত্যন্ত সহজ। অনুগ্রহ করে একটি অনন্য সংখ্যার সংমিশ্রণ বেছে নিন।",
    pinSuccessHeader: "🎉 নিরাপদ ইউপিআই পিন",
    pinSuccessText: "চমৎকার! আপনার পিন শক্তিশালী দেখাচ্ছে। মনে রাখবেন: এটি কখনো কল বা বার্তায় শেয়ার করবেন না।",
    pinTooShort: "পিন অবশ্যই ঠিক ৪টি সংখ্যার হতে হবে। আবার চেষ্টা করুন।",
    balanceResultText: "আপনার অ্যাকাউন্টের ব্যালেন্স হলো:",
    paymentResultText: "পেমেন্ট নিরাপদে পাঠানো হয়েছে:",
    paymentAmountText: "লেনদেনের পরিমাণ:",
    paymentReceiverName: "রাজেশ মুদি দোকান",
    merchantPayAction: "দোকানদারকে পেমেন্ট করুন (₹৫00)"
  },
  ta: {
    tagline: "டிஜிட்டல் வங்கி முறையில் கிராமப்புற சுயசார்பை மேம்படுத்துதல்",
    selectLanguage: "மொழியைத் தேர்வுசெய்:",
    heroBadge: "ஸ்பைஸ் மணி கண்டுபிடிப்பு ஆய்வகம்",
    heroTitle: "கிராமப்புற இந்தியாவிற்கான சுதந்திர வங்கி முறையை மேம்படுத்துதல்",
    heroText: "ஸ்பைஸ் மணி அதிகாரிகள் கிராமப்புற வாடிக்கையாளர்களுக்கு அன்றாட பணப் பரிவர்த்தனைகளில் உதவ அரிய பணிகளைச் செய்கிறார்கள். இருப்பினும், ஆன்லைன் மோசடிகளின் பயம், காட்சி வழிகாட்டுதல்கள் இல்லாதது மற்றும் தொழில்நுட்ப பயம் ஆகியவை வாடிக்கையாளர்களை சுதந்திரமாக வங்கிப் பணிகளைச் செய்யத் தடுக்கின்றன.",
    heroFocusTitle: "எங்கள் முக்கிய கவனம்",
    heroFocusDesc: "இந்த முன்மாதிரி வடிவம், ஒரு குரல் வழிகாட்டி ஏஐ உதவியாளர் எவ்வாறு பாதுகாப்பான யுபிஐ பின்னைப் பயன்படுத்துவது, கணக்கு இருப்பை சரிபார்ப்பது மற்றும் மோசடிகளைக் கண்டறிவது ஆகியவற்றை படிப் படியாகக் கற்பிக்கிறது என்பதை உருவகப்படுத்துகிறது.",
    legendVoice: "குரல் வழிகாட்டுதல் (வாய்ஸ் கைடு)",
    legendSimulator: "பாதுகாப்பான ஏடிஎம் சிமுலேட்டர்",
    legendFeedback: "நிகழ்நேர மதிப்பெண் கருத்து",
    metricsTitle: "எனது முன்னேற்றம் & தாக்கக் குறியீடுகள்",
    metricsLive: "நேரடி கருத்து",
    confidenceLabel: "நம்பிக்கை",
    confidenceTitle: "சுயசார்புத் தகுதி மதிப்பெண்",
    confidenceDesc: "உங்கள் மதிப்பெண்ணை 100% ஆக உயர்த்த இந்தப் பக்கத்தில் உள்ள வழிகாட்டப்பட்ட பயிற்சி தொகுப்புகளை முடித்து, பாதுகாப்பு சோதனைகளைத் தீர்க்கவும்.",
    modulesCompleted: "முடிவடைந்த பாடங்கள்",
    adhikariDependency: "அதிகாரி (முகவர்) சார்பு நிலை",
    dependencyTip: "இலக்கு: டிஜிட்டல் வங்கி பரிவர்த்தனைகளைச் செய்வதற்கான நம்பிக்கையைப் பெற்று இந்த சார்பு நிலையைக் குறைக்கவும்.",
    col1Label: "தொகுதி 1: குரல் ஏஐ வழிகாட்டி",
    statusActive: "இன்டராக்டிவ்",
    chatOnline: "ஆன்லைனில் உள்ளது",
    chatGuidedLessons: "வழிகாட்டப்பட்ட பாடத்தைத் தேர்வுசெய்:",
    lessonCheckBalance: "பாதுகாப்பாக இருப்பு விவரத்தை சரிபார்ப்பது எப்படி",
    lessonSendPayment: "பாதுகாப்பாக யுபிஐ பணம் அனுப்புவது எப்படி",
    lessonQuiz: "மோசடி கண்டறியும் வினாடி வினா",
    speakingLabel: "பேசுகிறது...",
    col2Label: "தொகுதி 2: பயிற்சி சாண்ட்பாக்ஸ்",
    statusPractice: "பாதுகாப்பான சாண்ட்பாக்ஸ்",
    sandboxTitle: "சேவ்பே ஏடிஎம் சிமுலேட்டர்",
    sandboxSandbox: "பயிற்சி",
    col3Label: "தொகுதி 3: மோசடி பாதுகாப்பு மையம்",
    callSimTitle: "ஃபிஷிங் அழைப்பு சிமுலேட்டர்",
    callSimDesc: "மோசடி அழைப்பை உருவகப்படுத்தி உங்கள் முடிவெடுக்கும் திறனைச் சோதிக்கவும்.",
    callSimContext: "மோசடி செய்பவர்கள் பெரும்பாலும் வங்கி மேலாளர் அல்லது மின்சார அதிகாரி போல நடித்து அழைத்து, ஓடிபி அல்லது யுபிஐ பின் கேட்கிறார்கள். மோசடி அழைப்பை அனுபவிக்க கீழே கிளிக் செய்க.",
    btnStartCall: "மோசடி அழைப்பு சிமுலேட்டரைத் தொடங்கு",
    dosTitle: "செய்ய வேண்டியவை மற்றும் செய்யக் கூடாதவை",
    do1Title: "பின்னைக் காப்பற்றவும்",
    do1Desc: "பொது இடங்களில் உங்கள் யுபிஐ அல்லது ஏடிஎம் பின்னை உள்ளிடும்போது விசைப்பலகையை மறைக்கவும்.",
    do2Title: "தேசிய உதவி எண் (1930)",
    do2Desc: "மோசடி நடந்தால், இழந்த நிதியை முடக்க முதல் 24 மணி நேரத்திற்குள் 1930 ஐ அழைக்கவும்.",
    dont1Title: "அழைப்பில் ஓடிபியைப் பகிர வேண்டாம்",
    dont1Desc: "எந்தவொரு வங்கி அதிகாரியும் அல்லது ஸ்பைஸ் அதிகாரியும் அழைப்பில் உங்கள் ஓடிபியைக் கேட்க மாட்டார்கள்.",
    dont2Title: "பணம் பெற கியூஆர் ஸ்கேன் செய்யக் கூடாது",
    dont2Desc: "கியூஆர் குறியீடுகள் பணம் அனுப்ப மட்டுமே பயன்படும், பணம் பெற ஸ்கேன் செய்ய வேண்டாம்.",
    footerText: "© 2026 ஸ்பைஸ் மணி டிஜிட்டல் கல்வியறிவு கண்டுபிடிப்பு போர்டல். வங்கி நம்பிக்கையை மேம்படுத்த உருவாக்கப்பட்டது.",
    footerPolicy: "தனியுரிமைக் கொள்கை",
    footerTerms: "பயிற்சி விதிகள்",

    // Accessibility Titles
    highContrastBtn: "அதிக கான்ட்ராஸ்ட்",
    largeTextBtn: "பெரிய எழுத்து",
    reducedMotionBtn: "இயக்கக் குறைப்பு",

    // Tabs
    tabSakhi: "ஏஐ சகி",
    tabAcademy: "அகாடமி",
    tabQuiz: "வினாடி வினா",

    // Voice Panel Headers
    voiceSpeedRate: "குரல் வேகம்:",
    btnSlower: "மெதுவாக",
    btnFaster: "வேகமாக",
    btnRepeat: "மீண்டும்",
    btnStop: "நிறுத்து",
    chatPlaceholder: "ஏஐ சகியிடம் உங்கள் மொழியில் கேளுங்கள்...",
    btnSend: "அனுப்பு",

    // Scam caller dialog labels
    callSimIncoming: "உள்வரும் அழைப்பு எச்சரிக்கை",
    callerName: "⚠️ அரசு மானிய உதவி மையம்",
    callerVerified: "மோசடி அழைப்பு எச்சரிக்கை",
    callRinging: "அழைப்பு ஒலிக்கிறது... அழைப்பை ஏற்க விரும்புகிறீர்களா அல்லது நிராகரிக்க விரும்புகிறீர்களா?",
    btnDecline: "நிராகரி",
    btnAccept: "ஏற்றுக்கொள்",
    callOpt1Title: "சரிபார்த்து ஓடிபியைப் பகிரவும்",
    callOpt1Desc: "உங்கள் கணக்கு முடக்கப்படுவதைத் தடுக்க உங்கள் மொபைலுக்கு வந்த ஓடிபியை அழைப்பாளரிடம் கூறவும்.",
    callOpt2Title: "அழைப்பைத் துண்டித்து எண்ணை முடக்கவும்",
    callOpt2Desc: "அழைப்பை உடனடியாகத் துண்டித்து, அந்த எண்ணை மோசடி எண் என முடக்கவும்.",
    btnDismissCall: "டேஷ்போர்டிற்குத் திரும்பு",

    // Sandbox Screens i18n
    sbHomeWelcome: "பாதுகாப்பான சாண்ட்பாக்ஸிற்கு வரவேற்கிறோம்",
    sbUpiButton: "யுபிஐ பாதுகாப்பான பயிற்சி",
    sbAtmButton: "ஏடிஎம் பயிற்சி டெர்மினல்",
    sbQrButton: "கியூஆர் குறியீடு ஸ்கேன் பயிற்சி",
    sbBalanceButton: "இருப்பு சரிபார்ப்பு",
    sbStatementButton: "மினி ஸ்டேட்மென்ட்",
    sbUpiPlaceholderName: "பெறுநரின் பெயரை உள்ளிடவும்",
    sbUpiPlaceholderId: "யுபிஐ ஐடியை உள்ளிடவும் (எ.கா. name@okhdfcbank)",
    sbUpiPlaceholderAmount: "தொகையை உள்ளிடவும் (₹)",
    sbUpiFormSubmit: "சரிபார்த்து பாதுகாப்பாக பணம் செலுத்தவும்",
    sbScanSuccess: "கியூஆர் குறியீடு வெற்றிகரமாக ஸ்கேன் செய்யப்பட்டது!",
    sbAtmPinLabel: "4 இலக்க ஏடிஎம் பின்னை உள்ளிடவும்",
    sbAtmSelectAccount: "கணக்கு வகையைத் தேர்ந்தெடுக்கவும்",
    sbAtmSavings: "சேமிப்புக் கணக்கு",
    sbAtmCurrent: "நடப்புக் கணக்கு",
    sbAtmSelectAmount: "திரும்பப் பெறும் தொகையைத் தேர்ந்தெடுக்கவும்",
    sbAtmAmountDispensing: "பணம் பாதுகாப்பாக வழங்கப்படுகிறது...",
    sbAtmReceiptText: "அச்சிடப்பட்ட பரிவர்த்தனை ரசீது வேண்டுமா?",
    sbAtmRemoveCard: "பயிற்சியை முடிக்க உங்கள் ஏடிஎம் கார்டை அகற்றவும்.",
    sbAtmSuccessTitle: "பணம் எடுத்தல் முடிந்தது",
    sbAtmSuccessDetail: "பணம் வழங்கப்பட்டது. கார்டு மற்றும் ரசீதை பாதுகாப்பாக வைக்கவும்.",
    sbBalanceResultText: "உங்கள் கணக்கு இருப்பு:",
    sbStatementHeader: "சமீபத்திய பரிவர்த்தனைகள் (ஸ்டேட்மென்ட்)",

    // Dynamic Texts inside script
    startGuideBal: "நான் பாதுகாப்பான கணக்கு இருப்பு சரிபார்ப்பு வழிகாட்டியைத் தொடங்கிவிட்டேன். வலதுபுறத்தில் உள்ள ஏடிஎம் திரையை (தொகுதி 2) பின்தொடரவும்! நான் குரல் மூலம் உங்களுக்கு வழிகாட்டுவேன்.",
    startGuidePay: "நான் பாதுகாப்பான யுபிஐ கட்டண வழிகாட்டியைத் தொடங்கிவிட்டேன். வலதுபுறத்தில் உள்ள ஏடிஎம் திரையை (தொகுதி 2) பின்தொடரவும்! விவரங்களை உள்ளிடவும்.",
    startGuideQuiz: "பாதுகாப்பு சோதனையைச் செய்வோம்! கீழே உள்ள அரட்டை பகுதியில் 'மோசடி கண்டறியும் வினாடி வினா'வை ஏற்றியுள்ளேன்.",
    micAcknowledge: "மைக்ரோஃபோன் கேட்கிறது... ஏதேனும் டிஜிட்டல் வங்கி கேள்விகளைக் கேளுங்கள்.",
    pinWarningHeader: "⚠️ எச்சரிக்கை: எளிய பின்",
    pinWarningText: "1234 அல்லது 0000 போன்ற எளிய பின்களை மோசடி செய்பவர்கள் எளிதில் யூகித்துவிடுவார்கள். தனித்துவமான எண்களைத் தேர்ந்தெடுக்கவும்.",
    pinSuccessHeader: "🎉 பாதுகாப்பான யுபிஐ பின்",
    pinSuccessText: "அருமை! உங்கள் பின் வலிமையாக உள்ளது. நினைவில் கொள்க: இந்த பின்னை அழைப்புகள் அல்லது செய்திகளில் பகிர வேண்டாம்.",
    pinTooShort: "பின் சரியாக 4 இலக்கங்களாக இருக்க வேண்டும். மீண்டும் முயல்க.",
    balanceResultText: "உங்கள் கணக்கு இருப்பு:",
    paymentResultText: "பணம் பாதுகாப்பாக அனுப்பப்பட்டது:",
    paymentAmountText: "பரிவர்த்தனைத் தொகை:",
    paymentReceiverName: "ராஜேஷ் மளிகைக் கடை",
    merchantPayAction: "வணிகருக்குக் கட்டணம் செலுத்தவும் (₹500)"
  },
  or: {
    tagline: "ଡିଜିଟାଲ୍ ବ୍ୟାଙ୍କିଙ୍ଗରେ ଗ୍ରାମୀଣ ଆତ୍ମନିର୍ଭରଶୀଳତାର ବିକାଶ",
    selectLanguage: "ଭାଷା ବାଛନ୍ତୁ:",
    heroBadge: "ସ୍ପାଇସ୍ ମନି ଇନୋଭେସନ ଲ୍ୟାବ୍",
    heroTitle: "ଗ୍ରାମୀଣ ଭାରତ ପାଇଁ ସ୍ୱାଧୀନ ବ୍ୟାଙ୍କିଙ୍ଗର ଉନ୍ନତି",
    heroText: "ସ୍ପାଇସ୍ ମନି ଅଧିକାରୀମାନେ ଗ୍ରାମୀଣ ଗ୍ରାହକମାନଙ୍କୁ ଦୈନନ୍ଦିନ କାରବାରରେ ସାହାଯ୍ୟ କରିବା ପାଇଁ ଅଦ୍ଭୁତ କାମ କରନ୍ତି । କିନ୍ତୁ, ଅନଲାଇନ୍ ଠକେଇର ଭୟ, ଦୃଶ୍ୟ ସଙ୍କେତର ଅଭାବ ଏବଂ ପ୍ରଯୁକ୍ତିବିଦ୍ୟାର ଭୟ ସେମାନଙ୍କୁ ସ୍ୱାଧୀନ ଭାବରେ ବ୍ୟାଙ୍କିଙ୍ଗ କରିବାରୁ ରୋକିଥାଏ ।",
    heroFocusTitle: "ଆମର ମୁଖ୍ୟ ଫୋକସ୍",
    heroFocusDesc: "ଏହି ପ୍ରୋଟୋଟାଇପ୍ ଦର୍ଶାଏ ଯେ କିପରି ଏକ ସ୍ୱର-ନିର୍ଦ୍ଦେଶିତ ଏଆଇ ସହାୟକ ସୁରକ୍ଷିତ ୟୁପିଆଇ ପିନ୍ ଦାଖଲ କରିବା, ବାଲାନ୍ସ ଚେକ୍ କରିବା ଏବଂ ଠକେଇ ଚିହ୍ନଟ କରିବା ପର୍ଯ୍ୟାୟ କ୍ରମେ ଶିଖାଇଥାଏ ।",
    legendVoice: "ଭଏସ୍ ଗାଇଡେଡ୍ (ସ୍ୱର ନିର୍ଦ୍ଦେଶ)",
    legendSimulator: "ସ୍ୱର ଗାଇଡ୍ ସୁରକ୍ଷିତ ଏଟିଏମ୍",
    legendFeedback: "ରିଅଲ-ଟାଇମ୍ ସ୍କୋର ଫିଡବ୍ୟାକ୍",
    metricsTitle: "ମୋର ପ୍ରଗତି ଏବଂ ପ୍ରଭାବ ସ୍କୋର",
    metricsLive: "ଲାଇଭ୍ ଫିଡବ୍ୟାକ୍",
    confidenceLabel: "ଆତ୍ମବିଶ୍ୱାସ",
    confidenceTitle: "ଆତ୍ମନିର୍ଭରଶୀଳ ଯୋଗ୍ୟତା ସ୍କୋର",
    confidenceDesc: "୧୦୦% ସ୍କୋର ବଢାଇବା ପାଇଁ ଏହି ପୃଷ୍ଠାରେ ଥିବା ନିର୍ଦ୍ଦେଶିତ ଅଭ୍ୟାସ ମଡ୍ୟୁଲ୍ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ ଏବଂ ସୁରକ୍ଷା ଯାଞ୍ଚ ସମାଧାନ କରନ୍ତୁ ।",
    modulesCompleted: "ସମ୍ପୂର୍ଣ୍ଣ ମଡ୍ୟୁଲ୍",
    adhikariDependency: "ଅଧିକାରୀ (ଏଜେଣ୍ଟ) ଉପରେ ନିର୍ଭରଶୀଳତା ସୂଚକାଙ୍କ",
    dependencyTip: "ଲକ୍ଷ୍ୟ: ଡିଜିଟାଲ୍ ବ୍ୟାଙ୍କିଙ୍ଗ୍ କାରବାର କରିବାର ଆତ୍ମବିଶ୍ୱାସ ହାସଲ କରି ଏହି ବାରକୁ ତଳକୁ ଆଣନ୍ତୁ ।",
    col1Label: "ମଡ୍ୟୁଲ୍ ୧: ଭଏସ୍ ଏଆଇ ଗାଇଡ୍",
    statusActive: "ଇଣ୍ଟରାକ୍ଟିଭ୍",
    chatOnline: "ଅନଲାଇନ ଓ ସକ୍ରିୟ",
    chatGuidedLessons: "ଏକ ନିର୍ଦ୍ଦେଶିତ ପାଠ ବାଛନ୍ତୁ:",
    lessonCheckBalance: "ସୁରକ୍ଷିତ ଭାବରେ ବାଲାନ୍ସ କିପରି ଯାଞ୍ଚ କରିବେ",
    lessonSendPayment: "ସୁରକ୍ଷିତ ୟୁପିଆଇ ପେମେଣ୍ଟ କିପରି ପଠାଇବେ",
    lessonQuiz: "ଠକେଇ ଚିହ୍ନଟ ପ୍ରଶ୍ନୋତ୍ତର",
    speakingLabel: "କହୁଛି...",
    col2Label: "ମଡ୍ୟୁଲ୍ ୨: ଅଭ୍ୟାସ ସ୍ୟାଣ୍ଡବକ୍ସ",
    statusPractice: "ସୁରକ୍ଷିତ ସ୍ୟାଣ୍ଡବକ୍ସ",
    sandboxTitle: "ସେଫପେ ଏଟିଏମ୍ ସିମୁଲେଟର",
    sandboxSandbox: "ଅଭ୍ୟାସ",
    col3Label: "ମଡ୍ୟୁଲ୍ ୩: ଠକେଇ ସୁରକ୍ଷା ହବ୍",
    callSimTitle: "ଫିସିଙ୍ଗ୍ କଲ୍ ସିମୁଲେଟର",
    callSimDesc: "ଏକ ନକଲି କଲ୍ ଅନୁଭବ କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କର ନିଷ୍ପତ୍ତିର ପରୀକ୍ଷା କରନ୍ତୁ ।",
    callSimContext: "ଠକମାନେ ପ୍ରାୟତଃ ବ୍ୟାଙ୍କ ମ୍ୟାନେଜର କିମ୍ବା ବିଦ୍ୟୁତ ଅଧିକାରୀ ସାଜି କଲ୍ କରନ୍ତି ଏବଂ ଓଟିପି କିମ୍ବା ୟୁପିଆଇ ପିନ୍ ମାଗନ୍ତି । ନକଲି କଲ୍ ଅନୁଭବ କରିବାକୁ ତଳେ କ୍ଲିକ୍ କରନ୍ତୁ ।",
    btnStartCall: "ନକଲି କଲ୍ ସିମୁଲେଟର ଆରମ୍ଭ କରନ୍ତୁ",
    dosTitle: "କଣ କରିବେ ଏବଂ କଣ କରିବେ ନାହିଁ ତାଲିକା",
    do1Title: "ପିନ୍ ଇନପୁଟ୍ ଲୁଚାନ୍ତୁ",
    do1Desc: "ସର୍ବସାଧାରଣ ସ୍ଥାନରେ ଆପଣଙ୍କର ୟୁପିଆଇ କିମ୍ବା ଏଟିଏମ୍ ପିନ୍ ଦାଖଲ କରିବା ସମୟରେ କିପ୍ୟାଡ୍ ଲୁଚାନ୍ତୁ ।",
    do2Title: "ଜାତୀୟ ହେଲ୍ପଲାଇନ (୧୯୩୦)",
    do2Desc: "ଯଦି ଠକେଇ ହୁଏ, ତେବେ ଟଙ୍କା ବ୍ଲକ କରିବାକୁ ପ୍ରଥମ ୨୪ ଘଣ୍ଟା ମଧ୍ୟରେ ୧୯୩୦ ଡାୟଲ କରନ୍ତୁ ।",
    dont1Title: "କଲରେ ଓଟିପି କଦାପି ସେୟାର କରନ୍ତୁ ନାହିଁ",
    dont1Desc: "କୌଣସି ବ୍ୟାଙ୍କ ଅଧିକାରୀ କିମ୍ବା ସ୍ପାଇସ୍ ଅଧିକାରୀ କଦାପି କଲରେ ଆପଣଙ୍କ ଓଟିପି ମାଗିବେ ନାହିଁ ।",
    dont2Title: "ଟଙ୍କา ପାଇବା ପାଇଁ କ୍ୟୁଆର୍ ସ୍କାନ୍ କରନ୍ତୁ ନାହିଁ",
    dont2Desc: "କ୍ୟୁଆର୍ କୋଡ୍ କେବଳ ଟଙ୍କା ପଠାଇବାର ସାଧନ, ଟଙ୍କା ପାଇବା ପାଇଁ କଦାପି ସ୍କାନ୍ କରନ୍ତୁ ନାହିଁ ।",
    footerText: "© 2026 ସ୍ପାଇସ୍ ମନି ଡିଜିଟାଲ୍ ସାକ୍ଷରତା ନବୋନ୍ମେଷ ପୋର୍ଟାଲ୍ । ବ୍ୟାଙ୍କିଙ୍ଗ୍ ଆତ୍ମବିଶ୍ୱାସ ବଢାଇବା ପାଇଁ ବିକଶିତ ।",
    footerPolicy: "ଗୋପନୀୟତା ନୀତି",
    footerTerms: "ବ୍ୟବହାରର ସର୍ତ୍ତାବଳୀ",

    // Accessibility Titles
    highContrastBtn: "ଉଚ୍ଚ କଣ୍ଟ୍ରାଷ୍ଟ",
    largeTextBtn: "ବଡ଼ ଅକ୍ଷର",
    reducedMotionBtn: "କମ୍ ଆନିମେସନ",

    // Tabs
    tabSakhi: "ଏଆଇ ସଖୀ",
    tabAcademy: "ଏକାଡେମୀ",
    tabQuiz: "କ୍ଲିକ୍ ଖେଳ",

    // Voice Panel Headers
    voiceSpeedRate: "ସ୍ୱର ଗତି:",
    btnSlower: "ଧୀମା",
    btnFaster: "ତୀବ୍ର",
    btnRepeat: "ଦୋହରାନ୍ତୁ",
    btnStop: "ରୋକନ୍ତୁ",
    chatPlaceholder: "ଆପଣଙ୍କ ଭାଷାରେ ସ୍ପାଇସ୍ ସଖୀକୁ ପଚାରନ୍ତୁ...",
    btnSend: "ପଠାନ୍ତୁ",

    // Scam caller dialog labels
    callSimIncoming: "ଇନକମିଙ୍ଗ୍ କଲ୍ ଆଲର୍ଟ",
    callerName: "⚠️ ସରକାରୀ ସବସିଡି ହେଲ୍ପଲାଇନ",
    callerVerified: "ସମ୍ଭାବ୍ୟ ଠକେଇ କଲ୍ ଆଲର୍ଟ",
    callRinging: "କଲ୍ ବାଜୁଛି... ଆପଣ କଲ୍ ଗ୍ରହଣ କରିବାକୁ ଚାହାଁନ୍ତି କିମ୍ବା ପ୍ରତ୍ୟାଖ୍ୟାନ କରିବାକୁ ଚାହାଁନ୍ତି?",
    btnDecline: "ପ୍ରତ୍ୟାଖ୍ୟାନ କରନ୍ତୁ",
    btnAccept: "ଗ୍ରହଣ କରନ୍ତୁ",
    callOpt1Title: "ସତ୍ୟାପନ କରନ୍ତୁ ଏବଂ ଓଟିପି ସେୟାର କରନ୍ତୁ",
    callOpt1Desc: "ଆପଣଙ୍କର ଆକାଉଣ୍ଟ ବ୍ଲକ ହେବାରୁ ରକ୍ଷା କରିବାକୁ ଆପଣଙ୍କ ଫୋନକୁ ଆସିଥିବା ଓଟିପି କଲରକୁ କୁହନ୍ତୁ ।",
    callOpt2Title: "କଲ୍ କାଟି ଦିଅନ୍ତୁ ଏବଂ ନମ୍ବର ବ୍ଲକ୍ କରନ୍ତୁ",
    callOpt2Desc: "କଲ୍ ତୁରନ୍ତ ଶେଷ କରନ୍ତୁ ଏବଂ କଲରକୁ ଠକ ଭାବରେ ବ୍ଲକ୍ କରନ୍ତୁ ।",
    btnDismissCall: "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରିଯାଆନ୍ତୁ",

    // Sandbox Screens i18n
    sbHomeWelcome: "ସୁରକ୍ଷିତ ସ୍ୟାଣ୍ଡବକ୍ସକୁ ସ୍ୱାଗତ",
    sbUpiButton: "ୟୁପିଆଇ ସୁରକ୍ଷିତ ଅଭ୍ୟାସ",
    sbAtmButton: "ଏଟିଏମ୍ ଅଭ୍ୟାସ ଟର୍ମିନାଲ୍",
    sbQrButton: "କ୍ୟୁଆର୍ କୋଡ୍ ସ୍କାନ୍ ଅଭ୍ୟାସ",
    sbBalanceButton: "ବାଲାନ୍ସ ଯାଞ୍ଚ",
    sbStatementButton: "ମିନି ଷ୍ଟେଟମେଣ୍ଟ",
    sbUpiPlaceholderName: "ପ୍ରାପ୍ତକର୍ତ୍ତାଙ୍କ ନାମ ଦାଖଲ କରନ୍ତୁ",
    sbUpiPlaceholderId: "ୟୁପିଆଇ ଆଇଡି ଦାଖଲ କରନ୍ତୁ (ଉଦାହରଣଃ name@okhdfcbank)",
    sbUpiPlaceholderAmount: "ରାଶି ଦାଖଲ କରନ୍ତୁ (₹)",
    sbUpiFormSubmit: "ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ସୁରକ୍ଷିତ ଭାବେ ପେମେଣ୍ଟ କରନ୍ତୁ",
    sbScanSuccess: "କ୍ୟୁଆର୍ କୋଡ୍ ସଫଳତାର ସହ ସ୍କାନ୍ କରାଗଲା!",
    sbAtmPinLabel: "୪ ଅଙ୍କ ବିଶିଷ୍ଟ ଏଟିଏମ୍ ପିନ୍ ଦାଖଲ କରନ୍ତୁ",
    sbAtmSelectAccount: "ଆକାଉଣ୍ଟ ପ୍ରକାର ବାଛନ୍ତୁ",
    sbAtmSavings: "ସଞ୍ಚୟ ଆକାଉଣ୍ଟ",
    sbAtmCurrent: "ଚାଲୁ ଆକାଉଣ୍ଟ",
    sbAtmSelectAmount: "ନିକାସ ରାଶି ବାଛନ୍ତୁ",
    sbAtmAmountDispensing: "ଟଙ୍କା ସୁରକ୍ଷିତ ଭାବରେ ବାହାରୁଛି...",
    sbAtmReceiptText: "ଆପଣ ଏକ ପ୍ରିଣ୍ଟେଡ୍ ରସିଦ ଚାହାଁନ୍ତି କି?",
    sbAtmRemoveCard: "ଦୟାକରି ଏଟିଏମ୍ କାର୍ଡ ବାହାର କରନ୍ତୁ ସେସନ୍ ସମ୍ପୂର୍ଣ୍ଣ କରିବାକୁ ।",
    sbAtmSuccessTitle: "କାରବାର ସମ୍ପୂର୍ଣ୍ଣ",
    sbAtmSuccessDetail: "ଟଙ୍କା ମିଳିଲା । ଆପଣଙ୍କ କାର୍ଡ ଓ ରସିଦ ସୁରକ୍ଷିତ ରଖନ୍ତୁ ।",
    sbBalanceResultText: "ଆପଣଙ୍କ ଆକାଉଣ୍ଟ ବାଲାନ୍ସ ହେଉଛି:",
    sbStatementHeader: "ସାମ୍ପ୍ରତିକ କାରବାର (ଷ୍ଟେଟମେଣ୍ଟ)",

    // Dynamic Texts inside script
    startGuideBal: "ମୁଁ ସୁରକ୍ଷିତ ବାଲାନ୍ସ ଯାଞ୍ଚ ମାର୍ଗଦର୍ଶିକା ଆରମ୍ଭ କରିଛି । ଡାହାଣ ପଟେ ଥିବା ଏଟିଏମ୍ ସ୍କ୍ରିନ୍ (ମଡ୍ୟୁଲ୍ ୨) ଅନୁସରଣ କରନ୍ତୁ! ମୁଁ ଆପଣଙ୍କୁ ମାର୍ଗଦର୍ଶନ କରିବି ।",
    startGuidePay: "ମୁଁ ସୁରକ୍ଷିତ ୟୁପିଆଇ ପେମେଣ୍ଟ ମାର୍ଗଦର୍ଶିକା ଆରମ୍ଭ କରିଛି । ଡାହାଣ ପଟେ ଥିବା ଏଟିଏମ୍ ସ୍କ୍ରିନ୍ (ମଡ୍ୟୁଲ୍ ୨) ଅନୁସରଣ କରନ୍ତୁ! ବିବରଣୀ ଦାଖଲ କରନ୍ତୁ ।",
    startGuideQuiz: "ଆସନ୍ତୁ ସୁରକ୍ଷା ଯାଞ୍ଚ କରିବା! ମୁଁ ତଳେ ଚାଟ୍ ବକ୍ସରେ 'ଠକେଇ ଚିହ୍ନଟ ପ୍ରଶ୍ନୋତ୍ତର' ଲୋଡ୍ କରିଛି ।",
    micAcknowledge: "ମାଇକ୍ରୋଫୋନ୍ ଶୁଣୁଛି... ମତେ ଯେକୌଣସି ଡିଜିଟାଲ୍ ବ୍ୟାଙ୍କିଙ୍ଗ୍ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ ।",
    pinWarningHeader: "⚠️ ସତର୍କତା: ଦୁର୍ବଳ ପିନ୍",
    pinWarningText: "୧୨୩୪ କିମ୍ବା ୦୦୦୦ ଭଳି ସାଧାରଣ ପିନ୍ ଅନୁମାନ କରିବା ଅତ୍ୟନ୍ତ ସହଜ । ଦୟାକରି ଏକ ଅନନ୍ୟ ସଂଖ୍ୟାର ମିଶ୍ରଣ ବାଛନ୍ତୁ ।",
    pinSuccessHeader: "🎉 ସୁରକ୍ଷିତ ୟୁପିଆଇ ପିନ୍",
    pinSuccessText: "ବହୁତ ବଢିଆ! ଆପଣଙ୍କ ପିନ୍ ଶକ୍ତିଶାଳୀ ଦେଖାଯାଉଛି । ମନେରଖନ୍ତୁ: ଏହାକୁ କଦାପି କଲ୍ କିମ୍ବା ମେସେଜରେ ସେୟାର କରନ୍ତୁ ନାହିଁ ।",
    pinTooShort: "ପିନ୍ ଠିକ୍ ୪ ଅଙ୍କ ବିଶିଷ୍ଟ ହେବା ଆବଶ୍ୟକ । ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ।",
    balanceResultText: "ଆପଣଙ୍କ ଆକାଉଣ୍ଟ ବାଲାନ୍ସ ହେଉଛି:",
    paymentResultText: "ପେମେଣ୍ଟ ସଫଳତାର ସହ ପଠାଗଲା:",
    paymentAmountText: "କାରବାର ରାଶି:",
    paymentReceiverName: "ରାଜେଶ ଗ୍ରୋସରୀ ଷ୍ଟୋର୍",
    merchantPayAction: "ଦୋକାନୀକୁ ପେମେଣ୍ଟ କରନ୍ତୁ (₹୫୦୦)"
  }
};

// ==========================================
// 2. GLOBAL STATE MACHINE
// ==========================================
let currentLanguage = 'en';
let confidenceScore = 50;
let completedModules = new Set(['welcome']);

// Sandbox State
let sandMode = 'HOME'; // HOME, UPI_FORM, UPI_PIN, UPI_SUCCESS, ATM_INSERT, ATM_PIN, ATM_SELECT_TYPE, ATM_SELECT_AMOUNT, ATM_DISPENSING, ATM_RECEIPT, ATM_REMOVE_CARD, ATM_SUCCESS, QR_SHOW, QR_SCANNING, QR_PIN, QR_SUCCESS, BALANCE_INQUIRY, MINI_STATEMENT
let activeInput = 'upi_name'; // upi_name, upi_id, upi_amount, upi_pin, atm_pin
let activeKeypadTarget = null; // binds keypad events
let upiNameVal = '';
let upiIdVal = '';
let upiAmountVal = '';
let upiPinVal = [];
let atmPinVal = [];
let atmAccountType = 'savings';
let atmWithdrawalAmount = '2000';

// Speech & Synthesis Settings
let ttsSpeaker = window.speechSynthesis;
let currentUtterance = null;
let isSpeaking = false;
let speechRate = 1.0;

// Tutor Academy Step Trackers
let currentLessonIndex = null;
let currentLessonStepIndex = 0;

// Interactive Quiz
let quizQuestions = [];
let currentQuizIndex = 0;
let quizScore = 0;
let quizTimer = 15;
let quizTimerInterval = null;

// Leaderboard and User Profile Gamification
let userXp = 0;
let userLevel = 1;
let unlockedBadges = new Set(['beginner']);
let timeSpentSeconds = 0;
let practicesCount = 0;
let fraudsBlockedCount = 0;
let learningTimeTimer = null;

// Accessibility Flags
let highContrastActive = false;
let largeTextActive = false;
let reducedMotionActive = false;

// Mini Statement Dataset (Feature 1.4: 5 transaction items)
const statementTransactions = [
  { desc: "ATM Cash Withdrawal (Savings)", amount: "-₹5,000.00", date: "18 July 2026", type: "debit" },
  { desc: "Salary Credited by Spice Money", amount: "+₹20,000.00", date: "15 July 2026", type: "credit" },
  { desc: "Electricity Bill Pay (AutoDebit)", amount: "-₹1,250.00", date: "10 July 2026", type: "debit" },
  { desc: "UPI Rajesh Grocery Store", amount: "-₹500.00", date: "05 July 2026", type: "debit" },
  { desc: "Cash Deposit SBI Branch", amount: "+₹2,500.00", date: "01 July 2026", type: "credit" }
];

// Leaderboard Database in LocalStorage
let leaderboardData = [];

// Chat History log to persist messages on tab switches
let chatHistoryLog = [];

// ==========================================
// 3. TUTOR ACADEMY DETAILED LESSON DATA
// ==========================================
const academyLessons = {
  en: [
    {
      title: "How to Check Balance Safely",
      steps: [
        {
          text: "Open your banking app or insert your ATM card. Select 'Check Balance'.",
          tts: "Step one: Open your banking app or insert your ATM card. Select 'Check Balance' on the screen.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div class="w-16 h-10 bg-slate-800 border-2 border-brand-green/60 rounded-lg flex items-center justify-between p-1.5 shadow">
              <span class="w-2.5 h-2.5 rounded bg-brand-green"></span>
              <span class="text-[8px] text-white font-extrabold uppercase">SBI</span>
            </div>
            <div class="absolute bottom-2 flex items-center gap-1 text-[9px] text-brand-green font-bold animate-pulse">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-green"></span> Check Balance
            </div>
          </div>`
        },
        {
          text: "Look around you to ensure no one is standing too close or looking over your shoulder.",
          tts: "Step two: Look around you to ensure no one is standing too close or looking over your shoulder. Privacy is your safety.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-4">
            <i data-lucide="eye" class="w-10 h-10 text-brand-orange animate-bounce"></i>
            <i data-lucide="user-check" class="w-10 h-10 text-brand-green"></i>
          </div>`
        },
        {
          text: "Cover the virtual or physical keypad with your hand while typing your secret 4-digit PIN.",
          tts: "Step three: Cover the keypad with your hand while typing your secret four-digit pin.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <div class="flex items-center gap-1.5 mb-1.5">
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
            </div>
            <div class="px-2.5 py-1 bg-brand-green/20 border border-brand-green/40 text-brand-green rounded text-[9px] font-bold">Keypad Covered</div>
          </div>`
        },
        {
          text: "Your balance is displayed securely. Check it, then click 'Clear/Done' immediately.",
          tts: "Step four: Your balance is displayed securely. Review the amount, then click clear or done immediately. Never write down this balance.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center p-2.5">
            <span class="text-[8px] text-slate-500 uppercase font-bold">Secure Balance</span>
            <span class="text-xl font-extrabold text-brand-green mt-1">₹25,640.80</span>
            <span class="text-[8px] text-slate-400 mt-1">Press Done to clear</span>
          </div>`
        }
      ]
    },
    {
      title: "How to Send UPI Safely",
      steps: [
        {
          text: "Open UPI app and enter the receiver's verified phone number, UPI ID, or scan their QR.",
          tts: "Step one: Open your UPI app and enter the receiver's verified phone number or UPI ID.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center p-2">
            <div class="w-28 py-1 px-2 bg-slate-800 border border-brand-border rounded text-[9px] text-slate-400 flex items-center justify-between">
              <span>Enter UPI ID</span>
              <i data-lucide="search" class="w-3 h-3 text-slate-500"></i>
            </div>
          </div>`
        },
        {
          text: "Verify the legal name displayed on screen before typing the amount. Confirm it is correct.",
          tts: "Step two: Double check the name displayed on screen to make sure it matches the vendor or person.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-2">
            <span class="w-6 h-6 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
            <div class="text-left">
              <div class="text-[10px] text-white font-extrabold">Rajesh Groceries</div>
              <div class="text-[8px] text-brand-green font-bold">Verified UPI Account</div>
            </div>
          </div>`
        },
        {
          text: "Enter the amount, shield the keyboard, and enter your secret UPI PIN to authorize.",
          tts: "Step three: Enter the amount, shield the keyboard, and type your secret UPI PIN.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <span class="text-xs text-slate-400">Amount: <strong>₹500</strong></span>
            <div class="flex gap-1 mt-2">
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
            </div>
          </div>`
        },
        {
          text: "Confirm payment success status green screen. Check for SMS receipt notification.",
          tts: "Step four: Confirm the payment success green checkmark. Wait for the SMS receipt.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <i data-lucide="check-circle-2" class="w-8 h-8 text-brand-green animate-bounce"></i>
            <span class="text-[9px] text-slate-400 mt-2 font-bold">Payment Transmitted</span>
          </div>`
        }
      ]
    },
    {
      title: "How to Receive Money Safely",
      steps: [
        {
          text: "To receive money, simply show your static QR code or tell the payer your UPI ID or phone number.",
          tts: "Step one: To receive money, only share your UPI ID or phone number, or show your QR code. Nothing else is needed.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center p-2.5">
            <i data-lucide="qr-code" class="w-12 h-12 text-white"></i>
            <div class="ml-2 text-left">
              <span class="text-[9px] text-slate-400 font-bold">My Personal QR</span>
            </div>
          </div>`
        },
        {
          text: "CRITICAL: You never need to enter your UPI PIN or scan a QR code to receive money.",
          tts: "Important rule: You never need to enter your UPI PIN or scan a QR code to receive money. Never.",
          illustration: `<div class="w-full h-24 bg-brand-red/10 border border-brand-red/30 rounded-xl flex flex-col items-center justify-center p-2.5">
            <span class="text-brand-red font-black text-sm uppercase">NO PIN REQUIRED</span>
            <span class="text-[8px] text-slate-400 mt-1">Receiving is automatic</span>
          </div>`
        },
        {
          text: "If someone asks you to enter your PIN or scan a code to 'receive' cash, it is a phishing scam. Decline!",
          tts: "Step three: If someone asks you to enter your PIN or scan a code to receive money, hang up immediately. It is a fraud attempt.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-3">
            <i data-lucide="shield-alert" class="w-10 h-10 text-brand-red animate-pulse"></i>
            <i data-lucide="phone-off" class="w-10 h-10 text-brand-red"></i>
          </div>`
        }
      ]
    },
    {
      title: "Scanning QR Codes Properly",
      steps: [
        {
          text: "Tap the 'Scan QR' button in your payment application.",
          tts: "Step one: Click scan QR code inside your UPI app to open the scanner camera.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center">
            <i data-lucide="scan" class="w-10 h-10 text-brand-orange"></i>
          </div>`
        },
        {
          text: "Hold phone steadily over the printed merchant standee code to frame the camera correctly.",
          tts: "Step two: Hold your phone camera steadily above the scanner QR standee.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center relative">
            <div class="absolute inset-4 border border-brand-orange/40 rounded flex items-center justify-center border-dashed">
              <i data-lucide="qr-code" class="w-8 h-8 text-slate-500"></i>
            </div>
            <div class="h-0.5 w-full bg-brand-orange animate-bounce"></div>
          </div>`
        },
        {
          text: "Verify the business name on the screen matches the physical store name before continuing.",
          tts: "Step three: Verify the business name showing on screen matches the shop name.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <span class="text-[9px] text-slate-500 uppercase">Verified Merchant</span>
            <span class="text-[11px] text-white font-extrabold mt-1">SHREE SHYAM CLOTH HOUSE</span>
          </div>`
        }
      ]
    },
    {
      title: "Checking Transaction History",
      steps: [
        {
          text: "Open banking or UPI app, scroll to bottom, and tap 'Transaction History' or 'Statement'.",
          tts: "Step one: Open your UPI application and click on transaction history to view recent transactions.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center">
            <i data-lucide="history" class="w-10 h-10 text-brand-green"></i>
          </div>`
        },
        {
          text: "Identify green records (+) as received payments, and red records (-) as sent payments.",
          tts: "Step two: Green items are money coming in, and red items are money spent. Review them closely.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col justify-center p-2.5 gap-1.5">
            <div class="flex justify-between text-[9px] text-brand-green font-bold">
              <span>Funds Received</span> <span>+₹2,000.00</span>
            </div>
            <div class="flex justify-between text-[9px] text-brand-red font-bold">
              <span>Merchant Spent</span> <span>-₹350.00</span>
            </div>
          </div>`
        },
        {
          text: "If you detect any transaction you did not perform, notify your bank immediately.",
          tts: "Step three: If you see any unrecognized deductions, lock your card and alert cybercrime helpline immediately.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-3">
            <i data-lucide="shield-alert" class="w-10 h-10 text-brand-red"></i>
            <i data-lucide="landmark" class="w-10 h-10 text-slate-300"></i>
          </div>`
        }
      ]
    },
    {
      title: "Resetting UPI PIN Safely",
      steps: [
        {
          text: "Go to Bank Settings -> Reset UPI PIN inside your official banking application.",
          tts: "Step one: Select reset pin inside bank accounts settings in your application.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center">
            <i data-lucide="key" class="w-10 h-10 text-brand-orange"></i>
          </div>`
        },
        {
          text: "Enter expiry date and last 6 digits of your ATM debit card when prompted.",
          tts: "Step two: Enter the last six digits of your ATM debit card and the card expiry date.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center">
            <div class="w-32 h-14 bg-gradient-to-tr from-brand-navy to-slate-800 border border-brand-border rounded-lg p-1.5 flex flex-col justify-between shadow">
              <span class="text-[7px] text-slate-400">Debit Card</span>
              <span class="text-[9px] text-white tracking-widest font-mono">**** **** 9283</span>
              <span class="text-[6px] text-slate-500 text-right">EX: 12/29</span>
            </div>
          </div>`
        },
        {
          text: "Enter the OTP code received via SMS. Never share this code on calls.",
          tts: "Step three: Enter the secure OTP code sent by your bank. Do not share it.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <i data-lucide="message-square-code" class="w-8 h-8 text-brand-green"></i>
            <span class="text-[8px] text-slate-400 font-bold mt-1">SMS Verification Code</span>
          </div>`
        },
        {
          text: "Enter your new strong PIN twice. Avoid standard patterns like 1234 or 9999.",
          tts: "Step four: Set a new secret strong pin twice. Do not use simple ones like one two three four.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-2">
            <i data-lucide="lock" class="w-8 h-8 text-brand-green"></i>
            <div class="text-left text-[9px] text-brand-green font-bold">PIN Updated Successfully</div>
          </div>`
        }
      ]
    },
    {
      title: "Reporting Online Fraud",
      steps: [
        {
          text: "Immediately dial cybercrime helpline 1930 within the first 24 hours of losing money.",
          tts: "Step one: Dial national helpline 1930 immediately to block lost transactions.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <div class="flex items-center gap-1 px-3 py-1.5 bg-brand-red/10 border border-brand-red/30 rounded-xl text-brand-red animate-bounce">
              <i data-lucide="phone-call" class="w-4 h-4"></i>
              <span class="text-xs font-black">DIAL 1930</span>
            </div>
          </div>`
        },
        {
          text: "File a cybercrime report online at the national portal cybercrime.gov.in.",
          tts: "Step two: Go to the government website cybercrime.gov.in and file a formal online complaint.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center">
            <i data-lucide="globe" class="w-8 h-8 text-brand-green"></i>
            <div class="ml-2 text-left text-[9px] text-white">complaint portal<br><span class="text-brand-green font-bold">cybercrime.gov.in</span></div>
          </div>`
        },
        {
          text: "Contact bank customer support to block your cards and accounts to prevent further theft.",
          tts: "Step three: Contact your bank manager or helpline to disable all debit cards.",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-3">
            <i data-lucide="lock-keyhole" class="w-10 h-10 text-brand-red"></i>
            <i data-lucide="landmark" class="w-10 h-10 text-slate-500"></i>
          </div>`
        }
      ]
    }
  ],
  hi: [
    {
      title: "बैलेंस सुरक्षित रूप से कैसे जांचें",
      steps: [
        {
          text: "बैंकिंग ऐप खोलें या एटीएम कार्ड डालें। 'बैलेंस जांचें' चुनें।",
          tts: "चरण एक: अपना बैंकिंग ऐप खोलें या एटीएम कार्ड डालें। स्क्रीन पर 'बैलेंस जांचें' चुनें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div class="w-16 h-10 bg-slate-800 border-2 border-brand-green/60 rounded-lg flex items-center justify-between p-1.5 shadow">
              <span class="w-2.5 h-2.5 rounded bg-brand-green"></span>
              <span class="text-[8px] text-white font-extrabold uppercase">SBI</span>
            </div>
            <div class="absolute bottom-2 flex items-center gap-1 text-[9px] text-brand-green font-bold animate-pulse">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-green"></span> बैलेंस जांच
            </div>
          </div>`
        },
        {
          text: "सुनिश्चित करें कि कोई बहुत करीब खड़ा नहीं है या आपके पीछे से नहीं देख रहा है।",
          tts: "चरण दो: सुनिश्चित करें कि कोई बहुत करीब खड़ा नहीं है या आपके पीछे से नहीं देख रहा है। प्राइवेसी सुरक्षा है।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-4">
            <i data-lucide="eye" class="w-10 h-10 text-brand-orange animate-bounce"></i>
            <i data-lucide="user-check" class="w-10 h-10 text-brand-green"></i>
          </div>`
        },
        {
          text: "अपना गुप्त 4-अंकीय पिन दर्ज करते समय कीपैड को अपने हाथ से छिपाएं।",
          tts: "चरण तीन: अपना गुप्त चार-अंकीय पिन टाइप करते समय कीपैड को अपने हाथ से छिपाएं।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <div class="flex items-center gap-1.5 mb-1.5">
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
            </div>
            <div class="px-2.5 py-1 bg-brand-green/20 border border-brand-green/40 text-brand-green rounded text-[9px] font-bold">कीपैड सुरक्षित</div>
          </div>`
        },
        {
          text: "बैलेंस चेक होने के बाद तुरंत 'क्लियर / डन' पर क्लिक करें।",
          tts: "चरण चार: आपका बैलेंस सुरक्षित रूप से दिखाई देगा। देखने के बाद तुरंत 'क्लियर / डन' पर क्लिक करें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center p-2.5">
            <span class="text-[8px] text-slate-500 uppercase font-bold">सुरक्षित बैलेंस</span>
            <span class="text-xl font-extrabold text-brand-green mt-1">₹25,640.80</span>
            <span class="text-[8px] text-slate-400 mt-1">डन दबाएं</span>
          </div>`
        }
      ]
    },
    {
      title: "सुरक्षित यूपीआई भुगतान कैसे भेजें",
      steps: [
        {
          text: "यूपीआई ऐप खोलें और प्राप्तकर्ता का नंबर, यूपीआई आईडी दर्ज करें या क्यूआर स्कैन करें।",
          tts: "चरण एक: यूपीआई ऐप खोलें और प्राप्तकर्ता का नंबर या यूपीआई आईडी दर्ज करें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center p-2">
            <div class="w-28 py-1 px-2 bg-slate-800 border border-brand-border rounded text-[9px] text-slate-400 flex items-center justify-between">
              <span>UPI ID दर्ज करें</span>
              <i data-lucide="search" class="w-3 h-3 text-slate-500"></i>
            </div>
          </div>`
        },
        {
          text: "राशि दर्ज करने से पहले स्क्रीन पर कानूनी नाम का मिलान अवश्य करें।",
          tts: "चरण दो: राशि दर्ज करने से पहले स्क्रीन पर दिखने वाले नाम का मिलान अवश्य करें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex items-center justify-center gap-2">
            <span class="w-6 h-6 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center"><i data-lucide="check" class="w-3.5 h-3.5"></i></span>
            <div class="text-left">
              <div class="text-[10px] text-white font-extrabold">राजेश किराना स्टोर</div>
              <div class="text-[8px] text-brand-green font-bold">सत्यापित खाता</div>
            </div>
          </div>`
        },
        {
          text: "राशि दर्ज करें, कीपैड को कवर करें और अपना यूपीआई पिन दर्ज करें।",
          tts: "चरण तीन: राशि दर्ज करें, कीपैड को कवर करें और अपना गुप्त यूपीआई पिन टाइप करें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <span class="text-xs text-slate-400">राशि: <strong>₹500</strong></span>
            <div class="flex gap-1 mt-2">
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
              <span class="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
            </div>
          </div>`
        },
        {
          text: "भुगतान की सफलता का हरा टिक मार्क देखें और एसएमएस की पुष्टि करें।",
          tts: "चरण चार: भुगतान की सफलता का हरा टिक मार्क देखें और एसएमएस जांचें।",
          illustration: `<div class="w-full h-24 bg-slate-900 border border-brand-border/60 rounded-xl flex flex-col items-center justify-center">
            <i data-lucide="check-circle-2" class="w-8 h-8 text-brand-green animate-bounce"></i>
            <span class="text-[9px] text-slate-400 mt-2 font-bold">भुगतान पूर्ण</span>
          </div>`
        }
      ]
    }
  ]
};

// ==========================================
// 4. SCAM SIMULATOR SCENARIOS (8 Unique Paths)
// ==========================================
const scamScenarios = {
  en: [
    {
      id: "kyc",
      title: "KYC UPDATE DEMAND",
      desc: "An SMS or caller says your KYC is expired and banking will block unless you share OTP.",
      ttsIntro: "Incoming Call alert. The caller says your KYC details are invalid and demands verification.",
      pitch: "Hello, this is SBI KYC Verification officer. Your bank card is suspended. Please share the 6-digit OTP code sent to your phone immediately to reactivate it.",
      choices: {
        A: {
          title: "Share OTP Code",
          text: "Give him the OTP code so your bank card works.",
          consequence: "scammed",
          xpPenalty: 20,
          dialog: "❌ DANGEROUS CHOICE! You shared your SMS OTP. Scammers used it to log in and drain ₹25,000 from your account! Banks never ask for OTP on calls."
        },
        B: {
          title: "Refuse & Call Helpline",
          text: "Tell him you will verify directly at your branch and hang up.",
          consequence: "safe",
          xpReward: 30,
          dialog: "🎉 EXCELLENT! You recognized a KYC scam. Real officers never request OTP verification on calls. Always verify directly at bank."
        }
      }
    },
    {
      id: "lottery",
      title: "LOTTERY JACKPOT WIN",
      desc: "Caller claims you won ₹25 Lakhs Kaun Banega Crorepati. Demands visual UPI scanning.",
      ttsIntro: "Congratulations call alert. The caller claims you won a major cash prize.",
      pitch: "Hello, congratulations! You won 25 lakh rupees from KBC. To activate the deposit, open your UPI App, scan this QR code, and enter your UPI PIN to claim.",
      choices: {
        A: {
          title: "Scan & Enter PIN",
          text: "Scan their claim code and enter your PIN to get the prize.",
          consequence: "scammed",
          xpPenalty: 30,
          dialog: "❌ TRAPPED! You scanned the QR and entered your PIN. Scammers instantly debited ₹15,000! Remember, PINs are only for sending money, never receiving."
        },
        B: {
          title: "Hang Up immediately",
          text: "Say no and terminate the call. Block the number.",
          consequence: "safe",
          xpReward: 25,
          dialog: "🎉 PERFECT DECISION! This is a typical lottery fraud. You never need to scan or enter your secret PIN to receive any money."
        }
      }
    },
    {
      id: "electricity",
      title: "ELECTRICITY BILL THREAT",
      desc: "Caller warns power will cut off in 10 minutes unless you pay directly via a link.",
      ttsIntro: "Electricity Department alert. They threaten to cut your electricity connection immediately.",
      pitch: "Hello, I am speaking from State Electricity Power Board. Your last bill of ₹500 is pending. If you do not pay via this SMS link in 10 minutes, your power is disconnected.",
      choices: {
        A: {
          title: "Click Link & Pay",
          text: "Hurry up, click the link, and type your banking login details.",
          consequence: "scammed",
          xpPenalty: 25,
          dialog: "❌ COMPROMISED! The link was a fake portal. Fraudsters stole your NetBanking passcode and transferred ₹18,000. Verify bills only on official apps."
        },
        B: {
          title: "Reject & Check Bill",
          text: "Ignore the threat. Verify bill status on official portal or local office.",
          consequence: "safe",
          xpReward: 35,
          dialog: "🎉 EXCELLENT SAFETY SENSE! Power boards do not threaten instant cut-offs over calls or ask for payments on unofficial links."
        }
      }
    },
    {
      id: "courier",
      title: "COURIER DELIVERY ADDRESS",
      desc: "Caller says a package for you cannot deliver unless you update via ₹5 payment.",
      ttsIntro: "Courier Service call alert. They request a small fee to re-deliver a parcel.",
      pitch: "Hello, a package under your name is delayed at custom depot. Please pay a minor fee of 5 rupees on this link to verify your home address, or we return the package.",
      choices: {
        A: {
          title: "Pay 5 Rupees Link",
          text: "It is only 5 rupees. Click link, enter UPI PIN to verify.",
          consequence: "scammed",
          xpPenalty: 20,
          dialog: "❌ SCAMMED! The 5 rupees link was a screen stealer script. It captured your UPI PIN, and fraudsters stole ₹8,000 soon after."
        },
        B: {
          title: "Decline Call",
          text: "Do not pay. Ignore courier claims if you did not order anything.",
          consequence: "safe",
          xpReward: 20,
          dialog: "🎉 SAFE! Smart move. Scammers use tiny charges as bait to steal PIN numbers and bank details."
        }
      }
    },
    {
      id: "verification",
      title: "SMS VERIFICATION CHECK",
      desc: "Spice Money coordinator demands a test OTP verification check on portal.",
      ttsIntro: "Portal coordinator verification call alert.",
      pitch: "Hi, I am calling from Spice Money technical cell. We are doing system updates. Please verify the code sent to your mobile right now to keep your wallet active.",
      choices: {
        A: {
          title: "Give SMS Code",
          text: "Read out the code so your wallet remains active.",
          consequence: "scammed",
          xpPenalty: 35,
          dialog: "❌ CRITICAL FAILURE! You shared your login OTP. The hacker accessed your wallet and stole all customer deposits. Spice Money never asks for OTP."
        },
        B: {
          title: "Hang up & Block",
          text: "Decline. Contact your official Spice field representative directly.",
          consequence: "safe",
          xpReward: 40,
          dialog: "🎉 OUTSTANDING! You prevented a wallet hack. Official support staff never call asking you to read back login credentials or verification codes."
        }
      }
    },
    {
      id: "refund",
      title: "CASH REBATE REFUND",
      desc: "Caller claims you have a cashback refund waiting. Asks you to scanning code.",
      ttsIntro: "Refund alert. They claim to send you a cashback refund.",
      pitch: "Hi, you have a government cash rebate of 3000 rupees pending. I am sending a payment request on GooglePay. Click 'Pay' and enter PIN to collect refund.",
      choices: {
        A: {
          title: "Accept & Enter PIN",
          text: "Click Pay request and type PIN to collect ₹3,000.",
          consequence: "scammed",
          xpPenalty: 30,
          dialog: "❌ SCAMMED! You clicked 'Pay' and entered your PIN. This sent ₹3,000 to the scammer's wallet instead of receiving it. UPI PIN is for paying, not receiving!"
        },
        B: {
          title: "Decline Request",
          text: "Reject the payment request and report the user on UPI app.",
          consequence: "safe",
          xpReward: 30,
          dialog: "🎉 SHIELD INSTALLED! You identified the refund scam. No refund requires clicking 'Pay' or inputting your secret security credentials."
        }
      }
    },
    {
      id: "pan",
      title: "PAN CARD SUSPENSION",
      desc: "SMS alerts your PAN card is linked to money laundering. Asks login to verify.",
      ttsIntro: "Government agency alert. They claim your PAN card is suspended.",
      pitch: "Alert: Your PAN card is blocked. Go to this link and enter your bank user ID and password to link PAN immediately, or your bank accounts are locked.",
      choices: {
        A: {
          title: "Verify on Link",
          text: "Click and input username and password immediately.",
          consequence: "scammed",
          xpPenalty: 25,
          dialog: "❌ VICTIM! You typed your credentials on a fake phishing portal. Scammers locked you out and transferred ₹22,000. Never enter password on SMS links."
        },
        B: {
          title: "Ignore & Report 1930",
          text: "Do not click. Report spam number to 1930 Cyber Cell.",
          consequence: "safe",
          xpReward: 30,
          dialog: "🎉 SAFE AND SMART! Official tax departments do not link PAN cards via unofficial SMS links requesting password details."
        }
      }
    },
    {
      id: "sim",
      title: "SIM CARD DEACTIVATION",
      desc: "Caller claims your SIM card block unless you install a remote support app.",
      ttsIntro: "Telecom officer warning call alert.",
      pitch: "Hello, this is Airtel SIM office. Your SIM registry is invalid. To keep it working, install 'AnyDesk' from App store and share the 9-digit security number.",
      choices: {
        A: {
          title: "Install Support App",
          text: "Install app and read out the 9-digit screen access number.",
          consequence: "scammed",
          xpPenalty: 40,
          dialog: "❌ DISASTER! AnyDesk allowed the scammer to see your mobile screen remotely. They read your banking SMS, stole your UPI PIN, and emptied ₹30,000!"
        },
        B: {
          title: "Hang Up immediately",
          text: "Refuse to install anything. Hang up and verify at SIM retailer.",
          consequence: "safe",
          xpReward: 35,
          dialog: "🎉 MASTER SAFE! You avoided remote access fraud. Never install remote control software (AnyDesk, TeamViewer) at the request of callers."
        }
      }
    }
  ],
  hi: [
    {
      id: "kyc",
      title: "केवाईसी अपडेट फ्रॉड",
      desc: "एक एसएमएस या कॉल जिसमें कहा गया है कि आपका केवाईसी समाप्त हो गया है और साझा न करने पर खाता ब्लॉक हो जाएगा।",
      ttsIntro: "केवाईसी अधिकारी का फर्जी कॉल आया है।",
      pitch: "नमस्ते, मैं एसबीआई केवाईसी अधिकारी बोल रहा हूँ। आपका खाता बंद होने वाला है। कृपया इसे चालू रखने के लिए आपके फोन पर आया 6 अंकों का ओटीपी तुरंत बताएं।",
      choices: {
        A: {
          title: "ओटीपी बताएं",
          text: "अपने खाते को ब्लॉक होने से बचाने के लिए ओटीपी साझा करें।",
          consequence: "scammed",
          xpPenalty: 20,
          dialog: "❌ बड़ा धोखा! आपने ओटीपी साझा कर दिया। धोखेबाज ने तुरंत लॉगिन करके आपके खाते से ₹25,000 निकाल लिए। बैंक कभी कॉल पर ओटीपी नहीं मांगते।"
        },
        B: {
          title: "साझा करने से मना करें",
          text: "कॉल काट दें और सीधे अपनी शाखा में जाकर पुष्टि करने की बात कहें।",
          consequence: "safe",
          xpReward: 30,
          dialog: "🎉 बहुत बढ़िया! आपने केवाईसी घोटाले को पहचाना। कोई भी सरकारी अधिकारी कॉल पर ओटीपी नहीं मांगता। हमेशा बैंक में सीधे सत्यापन करें।"
        }
      }
    }
  ]
};

// ==========================================
// 5. INTERACTIVE QUIZ DATASTORE (15 Questions)
// ==========================================
const masterQuizzes = {
  en: [
    {
      category: "UPI PIN",
      question: "A caller claiming to be a bank coordinator asks for your UPI PIN to process a government scheme. What do you do?",
      options: [
        { text: "Share the PIN code immediately", correct: false },
        { text: "Hang up and block the number", correct: true }
      ],
      reason: "Real bank officers or government coordinators never ask for your secret UPI PIN. This is a scam."
    },
    {
      category: "QR Codes",
      question: "You want to receive money from a customer. They send a QR code and ask you to scan it. Is this safe?",
      options: [
        { text: "No, scanning QR always deducts money from your account", correct: true },
        { text: "Yes, scanning helps deposit cash instantly", correct: false }
      ],
      reason: "Scanning a QR code registers a payment outward from your account. You only scan to send money."
    },
    {
      category: "Helplines",
      question: "If you lose money in a digital financial scam, what is the official government helpline number you should dial?",
      options: [
        { text: "Dial 1930 within the first 24 hours", correct: true },
        { text: "Call a random number search from Google", correct: false }
      ],
      reason: "1930 is the National Cyber Financial Fraud Helpline. Calling within the first 24 hours helps block lost funds."
    },
    {
      category: "Passwords",
      question: "Which of the following is considered a secure method for storing your ATM or UPI PIN?",
      options: [
        { text: "Write it on the back of your debit card", correct: false },
        { text: "Memorize it and do not write it down anywhere", correct: true }
      ],
      reason: "Writing your PIN on your card or inside phone notes makes it easy for thieves to drain your funds if lost."
    },
    {
      category: "Screen Sharing",
      question: "A service support caller asks you to install 'AnyDesk' to fix a software issue on your phone. What do you do?",
      options: [
        { text: "Install the app immediately", correct: false },
        { text: "Refuse to install and hang up", correct: true }
      ],
      reason: "Remote desktop apps allow fraudsters to view your screen, read your SMS OTPs, and access bank details."
    },
    {
      category: "Verification",
      question: "You receive an SMS warning that your electricity connection will be cut in 10 minutes unless you pay. What is safe?",
      options: [
        { text: "Pay immediately using the link in SMS", correct: false },
        { text: "Ignore link and pay only through official portals", correct: true }
      ],
      reason: "Electricity departments do not threaten disconnects within minutes or request payments via unofficial mobile links."
    },
    {
      category: "Social Media",
      question: "You see a post on Facebook claiming SBI is offering ₹5,000 relief funds if you click a link and login. Is this real?",
      options: [
        { text: "No, this is a phishing scam to steal login keys", correct: true },
        { text: "Yes, government distributes cash this way", correct: false }
      ],
      reason: "Official relief programs are announced on authorized websites, not via generic social media posts with suspicious links."
    },
    {
      category: "SIM Safety",
      question: "A text says your SIM card will expire in 2 hours unless you call a personal number. What do you do?",
      options: [
        { text: "Call and provide SIM details", correct: false },
        { text: "Ignore message or visit Airtel/Jio store directly", correct: true }
      ],
      reason: "Telecom providers send warning notices in official formats, never asking you to dial personal mobile numbers."
    },
    {
      category: "OTP Safety",
      question: "Is it safe to share an SMS OTP with a customer support executive if they call from your banking branch?",
      options: [
        { text: "No, OTP is strictly confidential", correct: true },
        { text: "Yes, they need it to verify my profile", correct: false }
      ],
      reason: "Bank staff do not require SMS OTP codes to access or verify your account profiles. OTP is exclusively for user authorization."
    },
    {
      category: "Refunds",
      question: "A stranger sends you ₹500 by 'mistake' via GPay and asks you to send it back. What is a key danger?",
      options: [
        { text: "It could be money laundering or account hacking bait", correct: true },
        { text: "No danger, it is just a mistake", correct: false }
      ],
      reason: "Fraudsters use money mule accounts to route stolen funds. Immediately tell them to contact their bank to reverse it."
    }
  ],
  hi: [
    {
      category: "यूपीआई पिन",
      question: "सरकारी योजना का लाभ देने के लिए कॉल करने वाला व्यक्ति आपसे यूपीआई पिन मांगता है। आप क्या करेंगे?",
      options: [
        { text: "पिन तुरंत साझा करें", correct: false },
        { text: "कॉल काट दें और नंबर ब्लॉक करें", correct: true }
      ],
      reason: "कोई भी बैंक कर्मचारी या सरकारी अधिकारी आपसे कभी भी यूपीआई पिन नहीं मांगता है।"
    },
    {
      category: "क्यूआर कोड",
      question: "पैसे प्राप्त करने के लिए क्या क्यूआर कोड को स्कैन करने की आवश्यकता होती है?",
      options: [
        { text: "नहीं, क्यूआर स्कैन करने से पैसे हमेशा कटते हैं", correct: true },
        { text: "हां, स्कैन करने से पैसे मिलते हैं", correct: false }
      ],
      reason: "क्यूआर कोड हमेशा भुगतान भेजने के लिए होता है, पैसे प्राप्त करने के लिए नहीं।"
    }
  ]
};

// ==========================================
// 6. CONVERSATIONAL AI ENGINE (Language Matcher)
// ==========================================
const aiSakhiResponses = {
  en: {
    pin_reset: "To reset your UPI PIN: 1) Open your banking app, 2) Go to settings and choose 'Reset PIN', 3) Enter the last 6 digits of your debit card & expiry, 4) Enter the SMS OTP, 5) Set your new 4-digit PIN. Never use weak PINs like 1234.",
    check_balance: "To check your account balance safely: 1) Tap 'Check Balance' inside your trusted app, 2) Look around to ensure privacy, 3) Cover the keypad with your hand, 4) Enter PIN. Never show your screen to anyone.",
    send_money: "To send UPI safely: 1) Enter UPI ID or phone number, 2) Check the legal verified name on the screen first, 3) Enter the amount, 4) Protect your keypad while entering the PIN. Confirm the green receipt screen.",
    receive_money: "Remember: You NEVER need to enter your UPI PIN or scan a QR code to receive money. Sharing your UPI ID or phone number is enough. If someone asks you to enter your PIN to receive funds, hang up!",
    report_fraud: "If you lose money in an online scam: 1) Call National Cyber Helpline 1930 immediately (within 24 hours), 2) File a complaint at cybercrime.gov.in, 3) Call your branch to lock your account.",
    fallback: "I can guide you on UPI PIN resets, balance checks, sending money safely, or reporting frauds. Tell me what you would like to do!"
  },
  hi: {
    pin_reset: "यूपीआई पिन रिसेट करने के लिए: 1) बैंकिंग ऐप खोलें, 2) सेटिंग में जाकर 'पिन रिसेट' चुनें, 3) डेबिट कार्ड के अंतिम 6 अंक और वैधता तिथि डालें, 4) ओटीपी डालें, 5) नया पिन बनाएं। 1234 जैसा आसान पिन कभी न बनाएं।",
    check_balance: "बैलेंस सुरक्षित रूप से जांचने के लिए: 1) अपने ऐप में 'बैलेंस जांचें' दबाएं, 2) सुनिश्चित करें कि कोई देख नहीं रहा है, 3) कीपैड छिपाकर पिन डालें। किसी को अपना बैलेंस न दिखाएं।",
    send_money: "सुरक्षित यूपीआई भेजने के लिए: 1) यूपीआई आईडी या नंबर दर्ज करें, 2) स्क्रीन पर सत्यापित नाम जांचें, 3) राशि डालें, 4) कीपैड छिपाकर पिन डालें।",
    receive_money: "याद रखें: पैसे प्राप्त करने के लिए यूपीआई पिन डालने या क्यूआर कोड स्कैन करने की आवश्यकता नहीं होती। केवल मोबाइल नंबर या यूपीआई आईडी बताना काफी है।",
    report_fraud: "ऑनलाइन धोखाधड़ी होने पर: 1) तुरंत (24 घंटे के भीतर) साइबर हेल्पलाइन 1930 पर कॉल करें, 2) cybercrime.gov.in पर शिकायत दर्ज करें, 3) अपना खाता ब्लॉक करने के लिए बैंक से संपर्क करें।",
    fallback: "मैं आपको यूपीआई पिन बदलने, बैलेंस चेक करने, पैसे भेजने या धोखाधड़ी की रिपोर्ट करने में मदद कर सकती हूं। पूछें!"
  }
};

const regexPatterns = {
  pin_reset: /(pin|reset|change|forgot|पिन|रिसेट|बदल)/i,
  check_balance: /(balance|amount|check|खाता|शेष|बैलेंस|जांच)/i,
  send_money: /(send|pay|transfer|money|भेज|भुगतान|पैसा|ट्रांसफर)/i,
  receive_money: /(receive|get|qr|कलेक्ट|प्राप्त|क्यूआर|पाने)/i,
  report_fraud: /(scam|fraud|complaint|helpline|block|1930|cybercrime|धोखा|घोटाला|रिपोर्ट|साइबर)/i
};

function matchAIResponse(query, lang) {
  const responses = aiSakhiResponses[lang] || aiSakhiResponses['en'];

  if (regexPatterns.pin_reset.test(query)) {
    return responses.pin_reset;
  } else if (regexPatterns.check_balance.test(query)) {
    return responses.check_balance;
  } else if (regexPatterns.send_money.test(query)) {
    return responses.send_money;
  } else if (regexPatterns.receive_money.test(query)) {
    return responses.receive_money;
  } else if (regexPatterns.report_fraud.test(query)) {
    return responses.report_fraud;
  }

  return responses.fallback;
}

// ==========================================
// 7. INITIALIZATION & STORAGE MANAGER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Load saved progress
  loadFromLocalStorage();

  // Set UI Language
  setLanguage(currentLanguage);

  // Render Sandbox
  renderSandboxViewport();

  // Bind Input Controls
  initializeAccessibilitySettings();

  // Create Lucide Icons
  lucide.createIcons();

  // Start Time Spent Tracker (Analytics Dashboard)
  startAnalyticsTimer();

  // Render Leaderboard & Graph
  drawAnalyticsGraph();
  renderLeaderboardTable();
  renderBadgesPanel();

  // Load initial welcome message
  addAssistantWelcomeMessage();
});

function loadFromLocalStorage() {
  try {
    const savedScore = localStorage.getItem('sakhi_confidenceScore');
    const savedModules = localStorage.getItem('sakhi_completedModules');
    const savedLevel = localStorage.getItem('sakhi_userLevel');
    const savedXp = localStorage.getItem('sakhi_userXp');
    const savedBadges = localStorage.getItem('sakhi_unlockedBadges');
    const savedLang = localStorage.getItem('sakhi_lang');
    const savedLeaderboard = localStorage.getItem('sakhi_leaderboard');

    // Stats analytics
    const savedPractices = localStorage.getItem('sakhi_practicesCount');
    const savedFrauds = localStorage.getItem('sakhi_fraudsBlockedCount');
    const savedSeconds = localStorage.getItem('sakhi_timeSpentSeconds');

    if (savedScore !== null) confidenceScore = parseInt(savedScore, 10);
    if (savedModules !== null) completedModules = new Set(JSON.parse(savedModules));
    if (savedLevel !== null) userLevel = parseInt(savedLevel, 10);
    if (savedXp !== null) userXp = parseInt(savedXp, 10);
    if (savedBadges !== null) unlockedBadges = new Set(JSON.parse(savedBadges));
    if (savedLang !== null) currentLanguage = savedLang;

    if (savedPractices !== null) practicesCount = parseInt(savedPractices, 10);
    if (savedFrauds !== null) fraudsBlockedCount = parseInt(savedFrauds, 10);
    if (savedSeconds !== null) timeSpentSeconds = parseInt(savedSeconds, 10);

    if (savedLeaderboard !== null) {
      leaderboardData = JSON.parse(savedLeaderboard);
    } else {
      // Default leaderboard dataset
      leaderboardData = [
        { name: "Suresh Patil", score: 95, level: 5, date: "15 July 2026" },
        { name: "Radha Devi", score: 85, level: 4, date: "16 July 2026" },
        { name: "Amit Kumar", score: 75, level: 3, date: "17 July 2026" },
        { name: "Meena Oraon", score: 65, level: 2, date: "18 July 2026" }
      ];
    }
  } catch (err) {
    console.error("Local storage load failed:", err);
  }
}

function saveToLocalStorage() {
  try {
    localStorage.setItem('sakhi_confidenceScore', confidenceScore.toString());
    localStorage.setItem('sakhi_completedModules', JSON.stringify([...completedModules]));
    localStorage.setItem('sakhi_userLevel', userLevel.toString());
    localStorage.setItem('sakhi_userXp', userXp.toString());
    localStorage.setItem('sakhi_unlockedBadges', JSON.stringify([...unlockedBadges]));
    localStorage.setItem('sakhi_lang', currentLanguage);
    localStorage.setItem('sakhi_leaderboard', JSON.stringify(leaderboardData));
    localStorage.setItem('sakhi_practicesCount', practicesCount.toString());
    localStorage.setItem('sakhi_fraudsBlockedCount', fraudsBlockedCount.toString());
    localStorage.setItem('sakhi_timeSpentSeconds', timeSpentSeconds.toString());
  } catch (err) {
    console.error("Local storage save failed:", err);
  }
}

// ==========================================
// 8. ACCESSIBILITY COMPANION
// ==========================================
function initializeAccessibilitySettings() {
  const contrastBtn = document.getElementById('btnA11yContrast');
  const textScaleBtn = document.getElementById('btnA11yText');
  const reducedMotionBtn = document.getElementById('btnA11yMotion');

  // Bind contrast toggle
  if (contrastBtn) {
    contrastBtn.onclick = () => {
      highContrastActive = !highContrastActive;
      if (highContrastActive) {
        document.documentElement.classList.add('high-contrast');
        contrastBtn.classList.add('bg-brand-orange', 'text-white');
        showToastNotification("High Contrast Enabled", "success");
      } else {
        document.documentElement.classList.remove('high-contrast');
        contrastBtn.classList.remove('bg-brand-orange', 'text-white');
      }
    };
  }

  // Bind text scale toggle
  if (textScaleBtn) {
    textScaleBtn.onclick = () => {
      largeTextActive = !largeTextActive;
      if (largeTextActive) {
        document.documentElement.classList.add('large-text');
        textScaleBtn.classList.add('bg-brand-orange', 'text-white');
        showToastNotification("Large Text Enabled", "success");
      } else {
        document.documentElement.classList.remove('large-text');
        textScaleBtn.classList.remove('bg-brand-orange', 'text-white');
      }
    };
  }

  // Bind reduced motion toggle
  if (reducedMotionBtn) {
    reducedMotionBtn.onclick = () => {
      reducedMotionActive = !reducedMotionActive;
      if (reducedMotionActive) {
        document.documentElement.classList.add('reduced-motion');
        reducedMotionBtn.classList.add('bg-brand-orange', 'text-white');
        showToastNotification("Reduced Motion Enabled", "success");
      } else {
        document.documentElement.classList.remove('reduced-motion');
        reducedMotionBtn.classList.remove('bg-brand-orange', 'text-white');
      }
    };
  }
}

// ==========================================
// 9. DYNAMIC TRANSLATION RENDERER
// ==========================================
function setLanguage(lang) {
  currentLanguage = lang;

  // Set dropdown language select state
  const langSelector = document.getElementById('langSelect');
  if (langSelector) langSelector.value = lang;

  // Render translations on all data-i18n tagged elements
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  // Re-translate active chat visual placeholders
  const inputEl = document.getElementById('chatInput');
  if (inputEl) inputEl.placeholder = translations[lang]['chatPlaceholder'] || translations['en']['chatPlaceholder'];

  const sendBtn = document.getElementById('sendChatBtn');
  if (sendBtn) sendBtn.textContent = translations[lang]['btnSend'] || translations['en']['btnSend'];

  // Refresh active lessons / structures
  if (currentLessonIndex !== null) {
    renderAcademyStep();
  }

  // Render modules progress labels
  updateProgressBars();
  renderBadgesPanel();
  renderLeaderboardTable();

  lucide.createIcons();
}

function handleLanguageChange(selectVal) {
  stopSpeaking();
  setLanguage(selectVal);
  saveToLocalStorage();
}

// ==========================================
// 10. VOICE ASSISTANT & TTS CONTROLLER
// ==========================================
function speakMessage(text) {
  if (!ttsSpeaker) return;

  // Cancel current speak
  ttsSpeaker.cancel();

  // Create utterance
  currentUtterance = new SpeechSynthesisUtterance(text);

  // Select local synthesis codes
  const speechCodeMap = {
    en: 'en-US',
    hi: 'hi-IN',
    bn: 'bn-IN',
    ta: 'ta-IN',
    or: 'or-IN'
  };

  currentUtterance.lang = speechCodeMap[currentLanguage] || 'en-US';
  currentUtterance.rate = speechRate;

  currentUtterance.onstart = () => {
    isSpeaking = true;
    const indicator = document.getElementById('speakingIndicator');
    if (indicator) indicator.classList.remove('hidden');

    // Wave animation block in header
    const waves = document.getElementById('speakingWaves');
    if (waves) waves.classList.remove('hidden');
  };

  currentUtterance.onend = () => {
    isSpeaking = false;
    const indicator = document.getElementById('speakingIndicator');
    if (indicator) indicator.classList.add('hidden');

    const waves = document.getElementById('speakingWaves');
    if (waves) waves.classList.add('hidden');
  };

  currentUtterance.onerror = () => {
    isSpeaking = false;
    const waves = document.getElementById('speakingWaves');
    if (waves) waves.classList.add('hidden');
  };

  ttsSpeaker.speak(currentUtterance);
}

function stopUtterance() {
  if (ttsSpeaker) {
    ttsSpeaker.cancel();
  }
  isSpeaking = false;
  const waves = document.getElementById('speakingWaves');
  if (waves) waves.classList.add('hidden');
}

function repeatUtterance() {
  if (currentUtterance) {
    ttsSpeaker.cancel();
    ttsSpeaker.speak(currentUtterance);
  }
}

function adjustRate(direction) {
  if (direction === 'slower') {
    speechRate = Math.max(speechRate - 0.15, 0.5);
  } else {
    speechRate = Math.min(speechRate + 0.15, 2.0);
  }

  // Speak tooltip rate
  showToastNotification(`Voice speed rate: ${speechRate.toFixed(2)}x`, "success");

  if (isSpeaking && currentUtterance) {
    const textToRepeat = currentUtterance.text;
    stopUtterance();
    speakMessage(textToRepeat);
  }
}

// Speech Recognition microphone integration
function startSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToastNotification("Voice recognition not supported on this browser.", "error");
    return;
  }

  stopUtterance();
  const recognition = new SpeechRecognition();

  const speechCodeMap = {
    en: 'en-US',
    hi: 'hi-IN',
    bn: 'bn-IN',
    ta: 'ta-IN',
    or: 'or-IN'
  };
  recognition.lang = speechCodeMap[currentLanguage] || 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  showToastNotification("🎙️ Listening... Speak now", "success");

  // Visual mic button animation pulse
  const micBtn = document.getElementById('micButton');
  if (micBtn) micBtn.classList.add('pulse-ring-active', 'bg-brand-orange');

  recognition.onresult = (event) => {
    const queryResult = event.results[0][0].transcript;
    addChatMessage('user', queryResult);

    // Process response
    setTimeout(() => {
      const response = matchAIResponse(queryResult, currentLanguage);
      addChatMessage('assistant', response);
      speakMessage(response);
    }, 600);
  };

  recognition.onerror = (err) => {
    console.error("Speech Recognition error:", err);
    showToastNotification("Failed to recognize voice. Try typing.", "error");
    if (micBtn) micBtn.classList.remove('pulse-ring-active', 'bg-brand-orange');
  };

  recognition.onend = () => {
    if (micBtn) micBtn.classList.remove('pulse-ring-active', 'bg-brand-orange');
  };

  recognition.start();
}

// ==========================================
// 11. TABBED INTERFACE CONTROLLER
// ==========================================
function switchTab(tabId) {
  const btnAI = document.getElementById('tabBtnAI');
  const btnAcademy = document.getElementById('tabBtnAcademy');
  const btnQuiz = document.getElementById('tabBtnQuiz');

  const contentAI = document.getElementById('tabContentAI');
  const contentAcademy = document.getElementById('tabContentAcademy');
  const contentQuiz = document.getElementById('tabContentQuiz');

  // Deactivate all
  btnAI.classList.remove('border-brand-orange', 'text-brand-orange');
  btnAI.classList.add('border-transparent', 'text-slate-400');
  btnAcademy.classList.remove('border-brand-orange', 'text-brand-orange');
  btnAcademy.classList.add('border-transparent', 'text-slate-400');
  btnQuiz.classList.remove('border-brand-orange', 'text-brand-orange');
  btnQuiz.classList.add('border-transparent', 'text-slate-400');

  contentAI.classList.add('hidden');
  contentAcademy.classList.add('hidden');
  contentQuiz.classList.add('hidden');

  // Stop synthesis on tab changes
  stopUtterance();

  if (tabId === 'ai') {
    btnAI.classList.add('border-brand-orange', 'text-brand-orange');
    contentAI.classList.remove('hidden');
  } else if (tabId === 'academy') {
    btnAcademy.classList.add('border-brand-orange', 'text-brand-orange');
    contentAcademy.classList.remove('hidden');
    renderAcademyList();
  } else if (tabId === 'quiz') {
    btnQuiz.classList.add('border-brand-orange', 'text-brand-orange');
    contentQuiz.classList.remove('hidden');
    initiateQuizScreen();
  }
}

// ==========================================
// 12. CHATBOT MANAGER
// ==========================================
function addAssistantWelcomeMessage() {
  const container = document.getElementById('chatMessageArea');
  if (container) container.innerHTML = '';

  const msgText = translations[currentLanguage]['sbHomeWelcome'] || "Namaste! I am Spice Sakhi. How can I help you safely bank online today?";
  addChatMessage('assistant', msgText);
}

function addChatMessage(sender, text) {
  const container = document.getElementById('chatMessageArea');

  const wrapper = document.createElement('div');
  wrapper.className = sender === 'user' ? 'flex justify-end w-full animate-fade-in' : 'flex justify-start w-full animate-fade-in';

  const bubble = document.createElement('div');
  if (sender === 'user') {
    bubble.className = 'bg-brand-orange text-white px-3.5 py-2 rounded-2xl rounded-tr-none max-w-[85%] shadow-md font-semibold text-xs leading-normal';
  } else {
    bubble.className = 'bg-brand-card border border-brand-border text-slate-200 px-3.5 py-2 rounded-2xl rounded-tl-none max-w-[85%] shadow-md text-xs leading-normal';
  }

  bubble.textContent = text;
  wrapper.appendChild(bubble);
  container.appendChild(wrapper);

  // Auto scroll
  container.scrollTop = container.scrollHeight;

  // Add to log array
  chatHistoryLog.push({ sender, text });
}

function sendUserText() {
  const inputEl = document.getElementById('chatInput');
  const textVal = inputEl.value.trim();
  if (!textVal) return;

  addChatMessage('user', textVal);
  inputEl.value = '';

  stopUtterance();

  // verified loader skeleton simulation
  setTimeout(() => {
    const matchedReply = matchAIResponse(textVal, currentLanguage);
    addChatMessage('assistant', matchedReply);
    speakMessage(matchedReply);
  }, 700);
}

// ==========================================
// 13. TUTOR ACADEMY CONTROLLER
// ==========================================
function renderAcademyList() {
  const container = document.getElementById('academyLessonsList');
  if (!container) return;
  container.innerHTML = '';

  const lessons = academyLessons[currentLanguage] || academyLessons['en'];

  lessons.forEach((lesson, index) => {
    const item = document.createElement('div');
    item.className = 'p-3 bg-brand-navy/60 border border-brand-border/60 rounded-xl flex items-center justify-between hover:border-brand-orange/60 transition-all cursor-pointer';
    item.onclick = () => launchLesson(index);

    item.innerHTML = `
      <div class="flex items-center gap-2.5">
        <span class="w-7 h-7 rounded-lg bg-brand-orange/15 text-brand-orange flex items-center justify-center font-bold text-xs">
          ${index + 1}
        </span>
        <div>
          <h5 class="text-xs font-bold text-white">${lesson.title}</h5>
          <p class="text-[9px] text-slate-500 mt-0.5">${lesson.steps.length} learning steps</p>
        </div>
      </div>
      <i data-lucide="play" class="w-4 h-4 text-slate-400"></i>
    `;
    container.appendChild(item);
  });

  lucide.createIcons();
}

function launchLesson(index) {
  currentLessonIndex = index;
  currentLessonStepIndex = 0;

  const list = document.getElementById('lessonListView');
  if (list) list.classList.add('hidden');

  const viewer = document.getElementById('activeLessonView');
  if (viewer) viewer.classList.remove('hidden');

  renderAcademyStep();
}

function renderAcademyStep() {
  const lessons = academyLessons[currentLanguage] || academyLessons['en'];
  const activeLesson = lessons[currentLessonIndex];
  const step = activeLesson.steps[currentLessonStepIndex];

  const title = document.getElementById('lessonTitle');
  if (title) title.textContent = activeLesson.title;
  
  const progress = document.getElementById('lessonStepProgress');
  if (progress) progress.textContent = `Step ${currentLessonStepIndex + 1} of ${activeLesson.steps.length}`;
  
  const desc = document.getElementById('lessonDescription');
  if (desc) desc.textContent = step.text;

  // Render visual illustration card
  const illustrationBox = document.getElementById('lessonIllustration');
  if (illustrationBox) illustrationBox.innerHTML = step.illustration;

  // Speak step
  speakMessage(step.tts);

  // Update back / next button visibility
  const prevBtn = document.getElementById('btnLessonPrev');
  const nextBtn = document.getElementById('btnLessonNext');

  if (prevBtn) prevBtn.disabled = currentLessonStepIndex === 0;

  if (nextBtn) {
    if (currentLessonStepIndex === activeLesson.steps.length - 1) {
      nextBtn.innerHTML = `<span>Finish</span> <i data-lucide="check" class="w-3.5 h-3.5"></i>`;
    } else {
      nextBtn.innerHTML = `<span>Next</span> <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>`;
    }
  }

  lucide.createIcons();
}

function handleAcademyPrev() {
  if (currentLessonStepIndex > 0) {
    currentLessonStepIndex--;
    renderAcademyStep();
  }
}

function handleAcademyNext() {
  const lessons = academyLessons[currentLanguage] || academyLessons['en'];
  const activeLesson = lessons[currentLessonIndex];

  if (currentLessonStepIndex < activeLesson.steps.length - 1) {
    currentLessonStepIndex++;
    renderAcademyStep();
  } else {
    // Lesson Complete trigger
    stopUtterance();

    // Reward XP (+50 XP)
    rewardXpPoints(50);
    showToastNotification(`Lesson complete! Unlocked +50 XP!`, "success");

    // Check if all lessons complete for expert badge
    completedModules.add(`lesson_${currentLessonIndex}`);
    checkAndAwardExpertBadge();

    // Reset view
    exitAcademyViewer();
  }
}

function exitAcademyViewer() {
  stopUtterance();
  currentLessonIndex = null;

  const list = document.getElementById('lessonListView');
  if (list) list.classList.remove('hidden');
  
  const viewer = document.getElementById('activeLessonView');
  if (viewer) viewer.classList.add('hidden');
}

function checkAndAwardExpertBadge() {
  const totalLessons = (academyLessons[currentLanguage] || academyLessons['en']).length;
  let allDone = true;
  for (let i = 0; i < totalLessons; i++) {
    if (!completedModules.has(`lesson_${i}`)) {
      allDone = false;
      break;
    }
  }

  if (allDone) {
    awardBadge('banking_expert');
  }
}

// ==========================================
// 14. INTERACTIVE QUIZ ARENA COMPONENT
// ==========================================
function initiateQuizScreen() {
  const quizList = masterQuizzes[currentLanguage] || masterQuizzes['en'];
  quizQuestions = [...quizList].sort(() => 0.5 - Math.random()).slice(0, 5); // Pick 5 random questions

  currentQuizIndex = 0;
  quizScore = 0;

  document.getElementById('quizStartView').classList.add('hidden');
  document.getElementById('quizPlayView').classList.remove('hidden');
  document.getElementById('quizLeaderboardView').classList.add('hidden');

  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (currentQuizIndex >= quizQuestions.length) {
    renderQuizSummary();
    return;
  }

  // Clear timer
  clearInterval(quizTimerInterval);

  const activeQ = quizQuestions[currentQuizIndex];

  // Progress Bar
  const percent = ((currentQuizIndex) / quizQuestions.length) * 100;
  document.getElementById('quizStepProgressBar').style.width = `${percent}%`;

  document.getElementById('quizCategoryBadge').textContent = activeQ.category;
  document.getElementById('quizProgressLabel').textContent = `Question ${currentQuizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById('quizQuestionText').textContent = activeQ.question;

  // Speak question
  speakMessage(activeQ.question);

  // Render options grid
  const grid = document.getElementById('quizOptionsGrid');
  grid.innerHTML = '';

  activeQ.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'w-full py-3 px-4 bg-brand-navy hover:bg-slate-800 border border-brand-border text-slate-200 font-bold text-xs rounded-xl text-left flex items-center justify-between transition-all cursor-pointer';
    btn.innerHTML = `<span>${opt.text}</span> <i data-lucide="circle" class="w-4 h-4 text-slate-500"></i>`;
    btn.onclick = () => submitQuizAnswer(opt.correct, btn);
    grid.appendChild(btn);
  });

  // Start 15s Timer
  quizTimer = 15;
  document.getElementById('quizTimerCount').textContent = quizTimer;
  document.getElementById('quizTimerLabel').className = "flex items-center gap-1 text-slate-400 font-bold text-xs";

  quizTimerInterval = setInterval(() => {
    quizTimer--;
    document.getElementById('quizTimerCount').textContent = quizTimer;

    if (quizTimer <= 5) {
      document.getElementById('quizTimerLabel').className = "flex items-center gap-1 text-brand-red font-bold text-xs animate-pulse";
    }

    if (quizTimer <= 0) {
      clearInterval(quizTimerInterval);
      // Auto-fail this question
      handleQuizTimeout();
    }
  }, 1000);

  lucide.createIcons();
}

function submitQuizAnswer(isCorrect, selectedBtn) {
  clearInterval(quizTimerInterval);
  stopUtterance();

  const activeQ = quizQuestions[currentQuizIndex];

  // Disable all options
  const buttons = document.querySelectorAll('#quizOptionsGrid button');
  buttons.forEach(btn => btn.disabled = true);

  if (isCorrect) {
    selectedBtn.classList.add('bg-brand-green/20', 'border-brand-green', 'text-brand-green');
    selectedBtn.querySelector('i').className = "w-4 h-4 text-brand-green";
    selectedBtn.querySelector('i').setAttribute('data-lucide', 'check-circle-2');

    quizScore += 20; // 20 points per question
    speakMessage("Correct answer!");
  } else {
    selectedBtn.classList.add('bg-brand-red/20', 'border-brand-red', 'text-brand-red');
    selectedBtn.querySelector('i').className = "w-4 h-4 text-brand-red";
    selectedBtn.querySelector('i').setAttribute('data-lucide', 'x-circle');

    // Highlight correct option
    buttons.forEach((btn, idx) => {
      if (activeQ.options[idx].correct) {
        btn.classList.add('bg-brand-green/10', 'border-brand-green/40', 'text-brand-green');
      }
    });

    speakMessage("Incorrect answer.");
  }

  // Draw explanation box
  const explanationDiv = document.createElement('div');
  explanationDiv.className = 'p-3 rounded-xl bg-slate-900 border border-brand-border/60 text-[10px] text-slate-300 leading-normal animate-fade-in mt-4 text-left';
  explanationDiv.innerHTML = `<strong>Explanation:</strong> ${activeQ.reason}`;
  document.getElementById('quizOptionsGrid').appendChild(explanationDiv);

  // Read narrative
  speakMessage(activeQ.reason);

  // Progress to next question button
  const contBtn = document.createElement('button');
  contBtn.className = 'w-full py-2.5 bg-brand-orange text-white font-bold rounded-xl mt-4 cursor-pointer text-xs';
  contBtn.textContent = currentQuizIndex === quizQuestions.length - 1 ? 'Show Summary' : 'Continue';
  contBtn.onclick = () => {
    currentQuizIndex++;
    renderQuizQuestion();
  };
  document.getElementById('quizOptionsGrid').appendChild(contBtn);

  lucide.createIcons();
}

function handleQuizTimeout() {
  stopUtterance();
  const buttons = document.querySelectorAll('#quizOptionsGrid button');
  buttons.forEach(btn => btn.disabled = true);

  // Highlight correct option
  const activeQ = quizQuestions[currentQuizIndex];
  buttons.forEach((btn, idx) => {
    if (activeQ.options[idx].correct) {
      btn.classList.add('bg-brand-green/10', 'border-brand-green/40', 'text-brand-green');
    }
  });

  const failText = "Time expired! Please review the safe explanation before continuing.";
  speakMessage(failText);

  const explanationDiv = document.createElement('div');
  explanationDiv.className = 'p-3 rounded-xl bg-slate-900 border border-brand-border/60 text-[10px] text-slate-300 leading-normal animate-fade-in mt-4 text-left';
  explanationDiv.innerHTML = `<span class="text-brand-red font-bold">Time Expired!</span><br><strong>Explanation:</strong> ${activeQ.reason}`;
  document.getElementById('quizOptionsGrid').appendChild(explanationDiv);

  const contBtn = document.createElement('button');
  contBtn.className = 'w-full py-2.5 bg-brand-orange text-white font-bold rounded-xl mt-4 cursor-pointer text-xs';
  contBtn.textContent = 'Continue';
  contBtn.onclick = () => {
    currentQuizIndex++;
    renderQuizQuestion();
  };
  document.getElementById('quizOptionsGrid').appendChild(contBtn);
  lucide.createIcons();
}

function renderQuizSummary() {
  document.getElementById('quizPlayView').classList.add('hidden');
  document.getElementById('quizLeaderboardView').classList.remove('hidden');

  document.getElementById('quizFinalScore').textContent = `${quizScore} / 100`;

  // Reward XP
  rewardXpPoints(quizScore);

  // Boost confidence
  if (quizScore >= 80) {
    confidenceScore = Math.min(confidenceScore + 15, 100);
    completedModules.add('quiz');
  }

  updateProgressBars();
  saveToLocalStorage();
}

function submitQuizScore() {
  const nameInput = document.getElementById('leaderboardNameInput');
  const nameVal = nameInput.value.trim();
  if (!nameVal) {
    showToastNotification("Please enter your name", "error");
    return;
  }

  // Add to leaderboard dataset
  const today = new Date();
  const dateStr = `${today.getDate()} ${today.toLocaleString('en-US', { month: 'short' })} ${today.getFullYear()}`;

  leaderboardData.push({
    name: nameVal,
    score: quizScore,
    level: userLevel,
    date: dateStr
  });

  // Sort leaderboard descending
  leaderboardData.sort((a, b) => b.score - a.score);

  // Cut off at 5 items
  leaderboardData = leaderboardData.slice(0, 5);

  nameInput.value = '';
  saveToLocalStorage();

  // Show leaderboard list
  showQuizStartScreen();
  showToastNotification("Score submitted to leaderboard!", "success");
}

function showQuizStartScreen() {
  document.getElementById('quizStartView').classList.remove('hidden');
  document.getElementById('quizPlayView').classList.add('hidden');
  document.getElementById('quizLeaderboardView').classList.add('hidden');
  renderLeaderboardTable();
}

// ==========================================
// 15. RISK-FREE TRANSACTION SANDBOX State Machine
// ==========================================
function renderSandboxViewport() {
  const container = document.getElementById('sandboxScreen');
  if (!container) return;
  container.innerHTML = '';

  // 1. HOME SCREEN
  if (sandMode === 'HOME') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center space-y-4 h-full p-2">
        <div class="space-y-1 mt-3">
          <h4 class="font-outfit font-extrabold text-white text-sm tracking-wide uppercase" data-i18n="sbHomeWelcome">${translations[currentLanguage]['sbHomeWelcome']}</h4>
          <p class="text-[10px] text-slate-500">Secure banking practice sandbox environment</p>
        </div>

        <div class="w-full space-y-2">
          <!-- UPI SAFE PRACTICE -->
          <button onclick="enterSandboxMode('UPI_FORM')" class="w-full py-3 bg-brand-navy border border-brand-border hover:border-brand-orange hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-between px-3.5 transition-all cursor-pointer">
            <span class="flex items-center gap-2">
              <i data-lucide="smartphone" class="w-4.5 h-4.5 text-brand-orange"></i>
              <span class="text-xs" data-i18n="sbUpiButton">${translations[currentLanguage]['sbUpiButton']}</span>
            </span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-brand-slate"></i>
          </button>

          <!-- ATM PRACTICE -->
          <button onclick="enterSandboxMode('ATM_INSERT')" class="w-full py-3 bg-brand-navy border border-brand-border hover:border-brand-green hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-between px-3.5 transition-all cursor-pointer">
            <span class="flex items-center gap-2">
              <i data-lucide="credit-card" class="w-4.5 h-4.5 text-brand-green"></i>
              <span class="text-xs" data-i18n="sbAtmButton">${translations[currentLanguage]['sbAtmButton']}</span>
            </span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-brand-slate"></i>
          </button>

          <!-- QR CODE PRACTICE -->
          <button onclick="enterSandboxMode('QR_SHOW')" class="w-full py-3 bg-brand-navy border border-brand-border hover:border-brand-orange hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-between px-3.5 transition-all cursor-pointer">
            <span class="flex items-center gap-2">
              <i data-lucide="qr-code" class="w-4.5 h-4.5 text-brand-orange"></i>
              <span class="text-xs" data-i18n="sbQrButton">${translations[currentLanguage]['sbQrButton']}</span>
            </span>
            <i data-lucide="chevron-right" class="w-4 h-4 text-brand-slate"></i>
          </button>

          <!-- BALANCE INQUIRY -->
          <button onclick="enterSandboxMode('BALANCE_INQUIRY')" class="w-full py-2.5 bg-brand-navy/60 border border-brand-border hover:border-brand-green hover:bg-slate-800 text-white rounded-xl flex items-center justify-between px-3.5 transition-all cursor-pointer">
            <span class="flex items-center gap-2 text-slate-300">
              <i data-lucide="wallet" class="w-4 h-4 text-brand-green"></i>
              <span class="text-[11px]" data-i18n="sbBalanceButton">${translations[currentLanguage]['sbBalanceButton']}</span>
            </span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-brand-slate"></i>
          </button>

          <!-- MINI STATEMENT -->
          <button onclick="enterSandboxMode('MINI_STATEMENT')" class="w-full py-2.5 bg-brand-navy/60 border border-brand-border hover:border-brand-orange hover:bg-slate-800 text-white rounded-xl flex items-center justify-between px-3.5 transition-all cursor-pointer">
            <span class="flex items-center gap-2 text-slate-300">
              <i data-lucide="receipt" class="w-4 h-4 text-brand-orange"></i>
              <span class="text-[11px]" data-i18n="sbStatementButton">${translations[currentLanguage]['sbStatementButton']}</span>
            </span>
            <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-brand-slate"></i>
          </button>
        </div>

        <div class="text-[8px] text-slate-500 font-bold uppercase tracking-wider mb-1">
          🔒 100% Secure Simulated Environment
        </div>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 2. UPI TRANSFER FORM
  else if (sandMode === 'UPI_FORM') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between p-2 h-full">
        <div class="space-y-3">
          <div class="flex items-center justify-between border-b border-brand-border pb-1.5 mt-1">
            <span class="text-[10px] font-extrabold text-brand-orange tracking-wider uppercase">UPI Safe Pay</span>
            <button onclick="cancelSandboxPractice()" class="text-[9px] text-slate-400 hover:text-white">Cancel</button>
          </div>

          <div class="space-y-2 text-left">
            <!-- Receiver Name -->
            <div>
              <label class="text-[9px] text-slate-400 uppercase font-bold">Receiver Name</label>
              <input type="text" id="sbUpiName" oninput="upiNameVal = this.value" onclick="focusSandboxField('upi_name')" value="${upiNameVal}" class="w-full bg-slate-900 border border-brand-border focus:border-brand-orange text-xs text-white px-2 py-1.5 rounded-lg mt-0.5 focus:outline-none" placeholder="${translations[currentLanguage]['sbUpiPlaceholderName']}">
            </div>

            <!-- UPI ID -->
            <div>
              <label class="text-[9px] text-slate-400 uppercase font-bold">UPI ID</label>
              <input type="text" id="sbUpiId" oninput="upiIdVal = this.value" onclick="focusSandboxField('upi_id')" value="${upiIdVal}" class="w-full bg-slate-900 border border-brand-border focus:border-brand-orange text-xs text-white px-2 py-1.5 rounded-lg mt-0.5 focus:outline-none" placeholder="${translations[currentLanguage]['sbUpiPlaceholderId']}">
            </div>

            <!-- Amount -->
            <div>
              <label class="text-[9px] text-slate-400 uppercase font-bold">Payment Amount (₹)</label>
              <input type="text" id="sbUpiAmount" oninput="upiAmountVal = this.value" onclick="focusSandboxField('upi_amount')" value="${upiAmountVal}" class="w-full bg-slate-900 border border-brand-border focus:border-brand-orange text-xs text-white px-2 py-1.5 rounded-lg mt-0.5 focus:outline-none" placeholder="${translations[currentLanguage]['sbUpiPlaceholderAmount']}">
            </div>
          </div>
        </div>

        <div class="space-y-2 mt-auto">
          <button onclick="submitUpiForm()" class="w-full py-2.5 bg-brand-orange text-white text-xs font-black rounded-xl cursor-pointer" data-i18n="sbUpiFormSubmit">
            ${translations[currentLanguage]['sbUpiFormSubmit']}
          </button>
        </div>
      </div>
    `;
    focusSandboxField(activeInput);
  }

  // 3. UPI PIN ENTRY
  else if (sandMode === 'UPI_PIN') {
    let pinDots = '';
    for (let i = 0; i < 4; i++) {
      if (i < upiPinVal.length) {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full bg-white border border-white mx-2 shadow-md"></span>`;
      } else {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full border-2 border-slate-700 mx-2"></span>`;
      }
    }

    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-2 mt-2 w-full">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider">UPI PIN Authorization</h4>
          <p class="text-[8px] text-slate-500">Securing payment connection</p>
        </div>

        <div class="flex justify-center items-center py-6">
          ${pinDots}
        </div>

        <div class="w-full rounded-xl bg-brand-orange/10 border border-brand-orange/20 p-2.5 text-left flex items-start gap-1.5 text-[9px] leading-relaxed text-brand-orange">
          <i data-lucide="alert-triangle" class="w-4 h-4 flex-shrink-0"></i>
          <span><strong>Shield Keypad:</strong> Bank executives or coordinators will never call requesting this secret PIN.</span>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1.5 px-3 bg-brand-card hover:bg-slate-800 border border-brand-border text-[9px] text-slate-400 font-bold rounded-lg cursor-pointer">
          Cancel Transaction
        </button>
      </div>
    `;
    activeKeypadTarget = 'upi_pin';
  }

  // 4. UPI SUCCESS SCREEN
  else if (sandMode === 'UPI_SUCCESS') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-2 mt-4">
          <!-- Animated success checkmark -->
          <div class="w-12 h-12 rounded-full bg-brand-green/10 border border-brand-green/30 text-brand-green flex items-center justify-center mx-auto animate-bounce">
            <i data-lucide="check-circle-2" class="w-7 h-7"></i>
          </div>
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-widest">Transaction Successful</h4>
        </div>

        <div class="space-y-1.5 bg-slate-900 border border-brand-border p-3 rounded-xl w-full text-left">
          <div class="flex justify-between border-b border-brand-border/60 pb-1.5">
            <span class="text-[10px] text-slate-400">Receiver:</span>
            <span class="text-[10px] font-bold text-white">${upiNameVal || 'Rajesh Groceries'}</span>
          </div>
          <div class="flex justify-between border-b border-brand-border/60 pb-1.5">
            <span class="text-[10px] text-slate-400">UPI ID:</span>
            <span class="text-[10px] text-slate-400">${upiIdVal || 'rajesh@okaxis'}</span>
          </div>
          <div class="flex justify-between pt-1">
            <span class="text-[10px] text-slate-400">Amount Paid:</span>
            <span class="text-[11px] font-black text-brand-green">₹${upiAmountVal || '500.00'}</span>
          </div>
        </div>

        <button onclick="exitSandboxToHome()" class="w-full py-2.5 bg-brand-navy hover:bg-slate-800 border border-brand-border text-white font-bold rounded-xl transition-all cursor-pointer text-xs">
          Return to Sandbox Home
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 5. ATM CARD INSERT SIMULATION
  else if (sandMode === 'ATM_INSERT') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1.5 mt-3">
          <h4 class="font-outfit font-extrabold text-white text-sm uppercase tracking-wider">ATM Terminal Simulator</h4>
          <p class="text-[10px] text-slate-500">Insert your card safely to start</p>
        </div>

        <!-- Visual representation of card slot -->
        <div class="w-full py-4 flex flex-col items-center justify-center">
          <div class="w-36 h-20 bg-gradient-to-tr from-brand-navy to-slate-900 border-2 border-brand-border rounded-xl p-2 relative shadow-lg mb-4 flex flex-col justify-between">
            <div class="flex justify-between items-start">
              <span class="w-5 h-4 bg-yellow-600 rounded-sm"></span> <!-- Gold chip -->
              <span class="text-[8px] text-brand-green font-bold tracking-wider">SafePay Debit</span>
            </div>
            <span class="text-[9px] text-white tracking-widest font-mono">**** **** 9283</span>
          </div>

          <div class="w-24 h-1.5 bg-brand-border border border-slate-700 rounded animate-pulse"></div> <!-- Card Slot -->
        </div>

        <button onclick="insertAtmCard()" class="w-full py-2.5 bg-brand-green text-white font-bold rounded-xl cursor-pointer text-xs animate-bounce">
          Insert ATM Card
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 6. ATM PIN ENTRY
  else if (sandMode === 'ATM_PIN') {
    let pinDots = '';
    for (let i = 0; i < 4; i++) {
      if (i < atmPinVal.length) {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full bg-white border border-white mx-2 shadow-md"></span>`;
      } else {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full border-2 border-slate-700 mx-2"></span>`;
      }
    }

    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1 mt-2">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider" data-i18n="sbAtmPinLabel">${translations[currentLanguage]['sbAtmPinLabel']}</h4>
          <p class="text-[8px] text-slate-500">Checking terminal security parameters</p>
        </div>

        <div class="flex justify-center items-center py-5">
          ${pinDots}
        </div>

        <div class="w-full rounded-xl bg-brand-green/10 border border-brand-green/20 p-2.5 text-left flex items-start gap-1.5 text-[9px] leading-relaxed text-brand-green">
          <i data-lucide="shield-check" class="w-4 h-4 flex-shrink-0"></i>
          <span><strong>Secure Practice:</strong> Cover the keypad with your spare hand to prevent hidden camera capture.</span>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1.5 px-3 bg-brand-card hover:bg-slate-800 border border-brand-border text-[9px] text-slate-400 font-bold rounded-lg cursor-pointer">
          Eject Card
        </button>
      </div>
    `;
    activeKeypadTarget = 'atm_pin';
  }

  // 7. ATM SELECT ACCOUNT TYPE
  else if (sandMode === 'ATM_SELECT_TYPE') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1.5 mt-2">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider" data-i18n="sbAtmSelectAccount">${translations[currentLanguage]['sbAtmSelectAccount']}</h4>
          <p class="text-[9px] text-slate-500">Select withdrawal debit host account</p>
        </div>

        <div class="w-full space-y-2">
          <button onclick="selectAtmAccount('savings')" class="w-full py-2.5 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer" data-i18n="sbAtmSavings">
            ${translations[currentLanguage]['sbAtmSavings']}
          </button>
          <button onclick="selectAtmAccount('current')" class="w-full py-2.5 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer" data-i18n="sbAtmCurrent">
            ${translations[currentLanguage]['sbAtmCurrent']}
          </button>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1.5 px-3 bg-brand-card border border-brand-border text-[9px] text-slate-400 rounded-lg cursor-pointer">
          Cancel
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 8. ATM SELECT AMOUNT
  else if (sandMode === 'ATM_SELECT_AMOUNT') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1.5 mt-2">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider" data-i18n="sbAtmSelectAmount">${translations[currentLanguage]['sbAtmSelectAmount']}</h4>
          <p class="text-[9px] text-slate-500">Select cash amount to withdraw</p>
        </div>

        <div class="grid grid-cols-2 gap-2.5 w-full">
          <button onclick="selectAtmAmount('500')" class="py-2 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer">₹500</button>
          <button onclick="selectAtmAmount('1000')" class="py-2 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer">₹1,000</button>
          <button onclick="selectAtmAmount('2000')" class="py-2 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer">₹2,000</button>
          <button onclick="selectAtmAmount('5000')" class="py-2 bg-brand-navy border border-brand-border hover:border-brand-green text-white font-bold rounded-xl text-xs cursor-pointer">₹5,000</button>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1.5 px-3 bg-brand-card border border-brand-border text-[9px] text-slate-400 rounded-lg cursor-pointer">
          Cancel
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 9. ATM DISPENSING LOADER SCREEN
  else if (sandMode === 'ATM_DISPENSING') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-center items-center text-center p-2 h-full space-y-4">
        <!-- Spinner loader -->
        <div class="w-12 h-12 border-4 border-brand-green/20 border-t-brand-green rounded-full animate-spin"></div>
        <div>
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-widest" data-i18n="sbAtmAmountDispensing">${translations[currentLanguage]['sbAtmAmountDispensing']}</h4>
          <p class="text-[8px] text-slate-500 mt-1">Please wait, secure cash counting in progress</p>
        </div>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 10. ATM RECEIPT INQUIRY
  else if (sandMode === 'ATM_RECEIPT') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-2 mt-4 flex flex-col items-center justify-center">
          <i data-lucide="printer" class="w-10 h-10 text-brand-green"></i>
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider mt-2" data-i18n="sbAtmReceiptText">${translations[currentLanguage]['sbAtmReceiptText']}</h4>
        </div>

        <div class="grid grid-cols-2 gap-3 w-full">
          <button onclick="selectAtmReceipt(true)" class="py-2.5 bg-brand-green text-white font-bold rounded-xl text-xs cursor-pointer">Yes, Print</button>
          <button onclick="selectAtmReceipt(false)" class="py-2.5 bg-brand-navy border border-brand-border hover:bg-slate-800 text-white font-bold rounded-xl text-xs cursor-pointer">No</button>
        </div>

        <div class="text-[8px] text-slate-500 font-bold">Receipt printed safely without card details</div>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 11. ATM CARD REMOVAL SCREEN
  else if (sandMode === 'ATM_REMOVE_CARD') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full animate-pulse">
        <div class="space-y-2 mt-4 flex flex-col items-center justify-center">
          <i data-lucide="credit-card" class="w-12 h-12 text-brand-orange animate-bounce"></i>
          <h4 class="font-outfit font-extrabold text-brand-orange text-xs uppercase tracking-widest" data-i18n="sbAtmRemoveCard">${translations[currentLanguage]['sbAtmRemoveCard']}</h4>
          <p class="text-[9px] text-slate-400 mt-1">Safety Rule: Never leave your debit card inside slot</p>
        </div>

        <button onclick="removeAtmCard()" class="w-full py-2.5 bg-brand-orange text-white font-bold rounded-xl cursor-pointer text-xs">
          Pull Out Card
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 12. ATM COMPLETE SCREEN
  else if (sandMode === 'ATM_SUCCESS') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-2 mt-4">
          <div class="w-12 h-12 rounded-full bg-brand-green/10 border border-brand-green/30 text-brand-green flex items-center justify-center mx-auto animate-bounce">
            <i data-lucide="check-circle-2" class="w-7 h-7"></i>
          </div>
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-widest" data-i18n="sbAtmSuccessTitle">${translations[currentLanguage]['sbAtmSuccessTitle']}</h4>
        </div>

        <div class="p-3.5 bg-slate-900 border border-brand-border rounded-xl w-full text-left space-y-1">
          <p class="text-[9px] text-slate-500 uppercase font-bold" data-i18n="sbAtmSuccessDetail">${translations[currentLanguage]['sbAtmSuccessDetail']}</p>
          <div class="text-[10px] text-white">Dispensed amount: <strong>₹${atmWithdrawalAmount}</strong></div>
          <div class="text-[9px] text-brand-slate">Session closed securely</div>
        </div>

        <button onclick="exitSandboxToHome()" class="w-full py-2.5 bg-brand-navy hover:bg-slate-800 border border-brand-border text-white font-bold rounded-xl transition-all cursor-pointer text-xs">
          Return to Sandbox Home
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 13. QR CODE SHOW AND ACTIVATE SCANNER BUTTONS
  else if (sandMode === 'QR_SHOW') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1.5 mt-2">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider">Merchant QR Scanner</h4>
          <p class="text-[9px] text-slate-500">Scan this code to simulate payment</p>
        </div>

        <!-- Simulated merchant standee QR -->
        <div class="bg-white p-3 rounded-2xl shadow-lg border-2 border-brand-border relative overflow-hidden flex flex-col items-center">
          <i data-lucide="qr-code" class="w-24 h-24 text-brand-dark"></i>
          <span class="text-[8px] text-brand-dark font-black tracking-wide mt-1">₹500 - Rajesh Grocery</span>
        </div>

        <button onclick="triggerQrScanTransition()" class="w-full py-2.5 bg-brand-orange text-white font-bold rounded-xl cursor-pointer text-xs">
          Scan QR Code
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 14. QR CODE SCANNING CAMERA ANIMATION OVERLAY
  else if (sandMode === 'QR_SCANNING') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full relative overflow-hidden">
        <div class="space-y-1.5 mt-2 z-10">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider">Focusing Camera</h4>
          <p class="text-[8px] text-slate-400">Position merchant QR inside borders</p>
        </div>

        <!-- Camera overlay scan lines -->
        <div class="w-28 h-28 border border-brand-orange/40 rounded flex items-center justify-center border-dashed relative z-10">
          <div class="absolute inset-0 bg-brand-orange/5 animate-pulse"></div>
          <div class="absolute h-0.5 w-full bg-brand-orange top-0 animate-bounce"></div> <!-- Scanning line -->
          <i data-lucide="qr-code" class="w-8 h-8 text-slate-700 animate-pulse"></i>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1 px-2.5 bg-slate-900 border border-brand-border text-[9px] text-slate-400 rounded cursor-pointer z-10">
          Cancel
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  // 15. QR PIN ENTRY
  else if (sandMode === 'QR_PIN') {
    let pinDots = '';
    for (let i = 0; i < 4; i++) {
      if (i < upiPinVal.length) {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full bg-white border border-white mx-2 shadow-md"></span>`;
      } else {
        pinDots += `<span class="w-3.5 h-3.5 rounded-full border-2 border-slate-700 mx-2"></span>`;
      }
    }

    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1 mt-2">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider">Confirm QR UPI PIN</h4>
          <p class="text-[8px] text-slate-500">Merchant: Rajesh Grocery (₹500.00)</p>
        </div>

        <div class="flex justify-center items-center py-5">
          ${pinDots}
        </div>

        <div class="w-full rounded-xl bg-brand-orange/10 border border-brand-orange/20 p-2.5 text-left flex items-start gap-1.5 text-[9px] leading-relaxed text-brand-orange">
          <i data-lucide="alert-triangle" class="w-4 h-4 flex-shrink-0"></i>
          <span><strong>Notice:</strong> Keep the PIN input hidden to avoid spy capture in public shops.</span>
        </div>

        <button onclick="cancelSandboxPractice()" class="py-1.5 px-3 bg-brand-card border border-brand-border text-[9px] text-slate-400 rounded-lg cursor-pointer">
          Cancel Payment
        </button>
      </div>
    `;
    activeKeypadTarget = 'qr_pin';
  }

  // 16. BALANCE INQUIRY VIEW
  else if (sandMode === 'BALANCE_INQUIRY') {
    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between items-center text-center p-2 h-full">
        <div class="space-y-1.5 mt-3">
          <h4 class="font-outfit font-extrabold text-white text-xs uppercase tracking-wider" data-i18n="sbBalanceButton">${translations[currentLanguage]['sbBalanceButton']}</h4>
          <p class="text-[9px] text-slate-500">Checking server registry balance node</p>
        </div>

        <div class="p-3.5 bg-slate-900 border border-brand-border rounded-xl w-full">
          <span class="text-[9px] text-brand-slate uppercase font-bold" data-i18n="sbBalanceResultText">${translations[currentLanguage]['sbBalanceResultText']}</span>
          <!-- Live counting effect -->
          <h3 id="balanceCounter" class="font-outfit font-black text-2xl text-brand-green mt-1">₹0.00</h3>
          <span class="text-[8px] text-slate-500 mt-1 block">Account No: SBI - ******392</span>
        </div>

        <button onclick="exitSandboxToHome()" class="w-full py-2 bg-brand-navy hover:bg-slate-800 border border-brand-border text-white font-bold rounded-xl cursor-pointer text-xs">
          Return to Sandbox Home
        </button>
      </div>
    `;
    activeKeypadTarget = null;
    animateBalanceCountUp();
  }

  // 17. MINI STATEMENT RENDERER (5 Transaction items list)
  else if (sandMode === 'MINI_STATEMENT') {
    let rowsHTML = '';
    statementTransactions.forEach((tx) => {
      const colorClass = tx.type === 'credit' ? 'text-brand-green' : 'text-brand-red';
      rowsHTML += `
        <div class="p-2.5 rounded-lg bg-brand-navy/60 border border-brand-border/60 flex items-center justify-between">
          <div class="text-left">
            <h6 class="text-[10px] font-bold text-white leading-tight">${tx.desc}</h6>
            <span class="text-[8px] text-slate-500 mt-0.5 block">${tx.date}</span>
          </div>
          <span class="text-[10px] font-black ${colorClass}">${tx.amount}</span>
        </div>
      `;
    });

    container.innerHTML = `
      <div class="flex-grow flex flex-col justify-between p-2 h-full">
        <div class="space-y-2 overflow-y-auto max-h-[220px] no-scrollbar">
          <h5 class="text-xs font-bold text-white tracking-wide uppercase border-b border-brand-border pb-1" data-i18n="sbStatementHeader">${translations[currentLanguage]['sbStatementHeader']}</h5>
          <div class="space-y-1.5 mt-1.5">
            ${rowsHTML}
          </div>
        </div>

        <button onclick="exitSandboxToHome()" class="w-full py-2 bg-brand-navy hover:bg-slate-800 border border-brand-border text-white font-bold rounded-xl mt-3 cursor-pointer text-xs flex-shrink-0">
          Return to Sandbox Home
        </button>
      </div>
    `;
    activeKeypadTarget = null;
  }

  lucide.createIcons();
}

function enterSandboxMode(mode) {
  sandMode = mode;
  upiPinVal = [];
  atmPinVal = [];
  renderSandboxViewport();
}

function cancelSandboxPractice() {
  sandMode = 'HOME';
  upiPinVal = [];
  atmPinVal = [];
  renderSandboxViewport();
}

function exitSandboxToHome() {
  sandMode = 'HOME';
  renderSandboxViewport();
}

// Field focus binder
function focusSandboxField(fieldId) {
  activeInput = fieldId;
  const labels = ['sbUpiName', 'sbUpiId', 'sbUpiAmount'];
  labels.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('border-brand-orange');
      el.classList.add('border-brand-border');
    }
  });

  const activeEl = document.getElementById(`sb${fieldId.charAt(0).toUpperCase() + fieldId.slice(1)}`);
  if (activeEl) {
    activeEl.classList.remove('border-brand-border');
    activeEl.classList.add('border-brand-orange');
  }

  // Bind key target
  activeKeypadTarget = fieldId;
}

function submitUpiForm() {
  const nameVal = document.getElementById('sbUpiName').value.trim();
  const idVal = document.getElementById('sbUpiId').value.trim();
  const amountVal = document.getElementById('sbUpiAmount').value.trim();

  if (!nameVal || !idVal || !amountVal) {
    showToastNotification("Please fill in receiver name, UPI ID, and amount", "error");
    return;
  }

  upiNameVal = nameVal;
  upiIdVal = idVal;
  upiAmountVal = amountVal;

  // verified loader skeleton simulation
  showToastNotification("Verifying UPI credentials with bank registry...", "success");

  setTimeout(() => {
    sandMode = 'UPI_PIN';
    upiPinVal = [];
    renderSandboxViewport();
  }, 1000);
}

// ATM Specifics
function insertAtmCard() {
  showToastNotification("ATM Card detected. Checking parameters...", "success");
  setTimeout(() => {
    sandMode = 'ATM_PIN';
    atmPinVal = [];
    renderSandboxViewport();
  }, 800);
}

function selectAtmAccount(type) {
  atmAccountType = type;
  sandMode = 'ATM_SELECT_AMOUNT';
  renderSandboxViewport();
}

function selectAtmAmount(amount) {
  atmWithdrawalAmount = amount;
  sandMode = 'ATM_DISPENSING';
  renderSandboxViewport();

  setTimeout(() => {
    sandMode = 'ATM_RECEIPT';
    renderSandboxViewport();
  }, 2000);
}

function selectAtmReceipt(print) {
  if (print) {
    showToastNotification("Printing receipt...", "success");
  }
  sandMode = 'ATM_REMOVE_CARD';
  renderSandboxViewport();
}

function removeAtmCard() {
  showToastNotification("Card Ejected. Keep your cash safely!", "success");

  // Confetti overlay trigger
  triggerSuccessConfetti();

  // Award Badge
  completedModules.add('sandbox');
  checkAndAwardUpiLearner();

  rewardXpPoints(100);

  // Boost confidence Score
  confidenceScore = Math.min(confidenceScore + 20, 100);
  practicesCount++;

  updateProgressBars();
  saveToLocalStorage();

  sandMode = 'ATM_SUCCESS';
  renderSandboxViewport();
}

function checkAndAwardUpiLearner() {
  awardBadge('upi_learner');
}

// QR Scanner transitions
function triggerQrScanTransition() {
  sandMode = 'QR_SCANNING';
  renderSandboxViewport();

  setTimeout(() => {
    sandMode = 'QR_PIN';
    upiPinVal = [];
    renderSandboxViewport();
  }, 1800);
}

// Balance Inquiry visual count-up count animation
function animateBalanceCountUp() {
  setTimeout(() => {
    const valEl = document.getElementById('balanceCounter');
    if (!valEl) return;

    let currentVal = 0;
    const targetVal = 25640.80;
    const duration = 1200;
    const frameRate = 1000 / 60;
    const totalFrames = duration / frameRate;
    const step = targetVal / totalFrames;

    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      currentVal += step;
      if (frame >= totalFrames) {
        currentVal = targetVal;
        clearInterval(interval);
      }
      valEl.textContent = `₹${currentVal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }, frameRate);

    // Confetti
    setTimeout(() => {
      triggerSuccessConfetti();
      completedModules.add('sandbox');
      confidenceScore = Math.min(confidenceScore + 10, 100);
      updateProgressBars();
      saveToLocalStorage();
    }, 1300);

  }, 100);
}

// ==========================================
// 16. VIRTUAL SIM KEYPAD ROUTER
// ==========================================
function pressKey(key) {
  // 1. PIN inputs (UPI, ATM, QR)
  if (activeKeypadTarget === 'upi_pin' || activeKeypadTarget === 'qr_pin') {
    if (key === 'CLEAR') {
      upiPinVal = [];
      renderSandboxViewport();
      return;
    }

    if (key === 'SUBMIT') {
      if (upiPinVal.length < 4) {
        showToastNotification("PIN must be exactly 4 digits", "error");
        return;
      }

      // Check for weak PIN
      const pinString = upiPinVal.join('');
      const weakPINs = ['1234', '0000', '1111', '2222', '3333', '4444', '5555', '6666', '7777', '8888', '9999', '2580'];

      if (weakPINs.includes(pinString)) {
        showToastNotification("⚠️ Weak PIN warning triggered!", "error");

        // AI Sakhi speaks warning
        speakMessage(translations[currentLanguage]['pinWarningText'] || "Simple PINs like 1234 are easy to guess. Choose a unique PIN.");

        // Lower confidence
        confidenceScore = Math.max(confidenceScore - 10, 0);
        updateProgressBars();
        saveToLocalStorage();

        sandMode = 'HOME';
        renderSandboxViewport();
      } else {
        // Success payment
        triggerSuccessConfetti();
        showToastNotification("Payment sent successfully!", "success");

        // Boost confidence
        confidenceScore = Math.min(confidenceScore + 15, 100);
        practicesCount++;
        completedModules.add('sandbox');
        checkAndAwardUpiLearner();

        rewardXpPoints(120);
        updateProgressBars();
        saveToLocalStorage();

        sandMode = 'UPI_SUCCESS';
        renderSandboxViewport();
      }
      return;
    }

    if (upiPinVal.length < 4) {
      upiPinVal.push(key);
      renderSandboxViewport();
    }
  }

  else if (activeKeypadTarget === 'atm_pin') {
    if (key === 'CLEAR') {
      atmPinVal = [];
      renderSandboxViewport();
      return;
    }

    if (key === 'SUBMIT') {
      if (atmPinVal.length < 4) {
        showToastNotification("PIN must be 4 digits", "error");
        return;
      }

      const pinString = atmPinVal.join('');
      if (['1234', '0000', '1111', '2580'].includes(pinString)) {
        showToastNotification("Weak PIN, redirecting...", "error");
        speakMessage("That PIN is extremely easy to guess. Always use an irregular combination of digits.");
        confidenceScore = Math.max(confidenceScore - 10, 0);
        updateProgressBars();
        saveToLocalStorage();
        sandMode = 'ATM_INSERT';
        renderSandboxViewport();
      } else {
        sandMode = 'ATM_SELECT_TYPE';
        renderSandboxViewport();
      }
      return;
    }

    if (atmPinVal.length < 4) {
      atmPinVal.push(key);
      renderSandboxViewport();
    }
  }

  // 2. UPI Form character input
  else if (activeKeypadTarget === 'upi_name') {
    const template = "Ramesh Kumar";
    if (key === 'CLEAR') {
      upiNameVal = '';
    } else if (key === 'SUBMIT') {
      focusSandboxField('upi_id');
      return;
    } else {
      if (upiNameVal.length < template.length) {
        upiNameVal += template[upiNameVal.length];
      }
    }
    const input = document.getElementById('sbUpiName');
    if (input) input.value = upiNameVal;
  }

  else if (activeKeypadTarget === 'upi_id') {
    const template = "ramesh@paytm";
    if (key === 'CLEAR') {
      upiIdVal = '';
    } else if (key === 'SUBMIT') {
      focusSandboxField('upi_amount');
      return;
    } else {
      if (upiIdVal.length < template.length) {
        upiIdVal += template[upiIdVal.length];
      }
    }
    const input = document.getElementById('sbUpiId');
    if (input) input.value = upiIdVal;
  }

  else if (activeKeypadTarget === 'upi_amount') {
    if (key === 'CLEAR') {
      upiAmountVal = '';
    } else if (key === 'SUBMIT') {
      submitUpiForm();
      return;
    } else {
      upiAmountVal += key;
    }
    const input = document.getElementById('sbUpiAmount');
    if (input) input.value = upiAmountVal;
  }
}

// ==========================================
// 17. SCAM CALL SIMULATOR
// ==========================================
function startScamCall() {
  stopUtterance();

  // Pick scenario from dropdown select
  const selectVal = document.getElementById('scamScenarioSelect').value;
  const langScenarios = scamScenarios[currentLanguage] || scamScenarios['en'];

  let activeScenario = langScenarios.find(s => s.id === selectVal);
  if (!activeScenario) {
    activeScenario = langScenarios[0];
  }

  const overlay = document.getElementById('callOverlay');
  const dialog = document.getElementById('callDialogBox');
  const actionsGrid = document.getElementById('callActionsGrid');
  const decisionGrid = document.getElementById('callDecisionGrid');
  const dismissBtn = document.getElementById('callDismissBtn');
  const callCard = document.getElementById('callCard');
  const callerNameEl = document.getElementById('callerIdName');

  // Load Caller details
  callerNameEl.textContent = activeScenario.title;
  dialog.textContent = activeScenario.pitch;

  // Set Ringing wobbling
  callCard.className = "w-full max-w-sm rounded-[32px] bg-gradient-to-b from-brand-navy to-brand-dark border border-brand-border p-6 text-center relative shadow-2xl phone-ring-active";

  actionsGrid.classList.remove('hidden');
  decisionGrid.classList.add('hidden');
  dismissBtn.classList.add('hidden');
  overlay.classList.remove('hidden');

  // Trigger speech
  speakMessage(activeScenario.ttsIntro + ". " + activeScenario.pitch);
}

function handleCallResponse(choice) {
  stopUtterance();
  const dialog = document.getElementById('callDialogBox');
  const actionsGrid = document.getElementById('callActionsGrid');
  const decisionGrid = document.getElementById('callDecisionGrid');
  const dismissBtn = document.getElementById('callDismissBtn');
  const callCard = document.getElementById('callCard');

  callCard.className = "w-full max-w-sm rounded-[32px] bg-gradient-to-b from-brand-navy to-brand-dark border border-brand-border p-6 text-center relative shadow-2xl";

  const selectVal = document.getElementById('scamScenarioSelect').value;
  const langScenarios = scamScenarios[currentLanguage] || scamScenarios['en'];
  const activeScenario = langScenarios.find(s => s.id === selectVal) || langScenarios[0];

  if (choice === 'decline') {
    const text = currentLanguage === 'hi' ? "सफल ब्लॉक! आपने संदिग्ध कॉल काट दिया। यह सबसे सुरक्षित निर्णय है!" :
      currentLanguage === 'bn' ? "সফল ব্লক! আপনি সন্দেহজনক কল কেটে দিয়েছেন। এটিই নিরাপদ সিদ্ধান্ত!" :
        "Outstanding security sense! You hung up and blocked the scammer call.";

    dialog.innerHTML = `<span class="text-brand-green font-bold">${text}</span>`;
    speakMessage(text);

    // Reward XP (+80 XP)
    rewardXpPoints(80);
    completedModules.add('callSim');
    awardBadge('fraud_fighter');

    fraudsBlockedCount++;
    confidenceScore = Math.min(confidenceScore + 15, 100);

    actionsGrid.classList.add('hidden');
    dismissBtn.classList.remove('hidden');

    triggerSuccessConfetti();
  }

  else if (choice === 'accept') {
    actionsGrid.classList.add('hidden');
    decisionGrid.classList.remove('hidden');

    // Update buttons in decision grid based on scenario configuration
    const opt1Btn = decisionGrid.children[0];
    const opt2Btn = decisionGrid.children[1];

    opt1Btn.querySelector('h5').textContent = activeScenario.choices.A.title;
    opt1Btn.querySelector('p').textContent = activeScenario.choices.A.text;
    opt1Btn.onclick = () => submitCallChoice('A', activeScenario);

    opt2Btn.querySelector('h5').textContent = activeScenario.choices.B.title;
    opt2Btn.querySelector('p').textContent = activeScenario.choices.B.text;
    opt2Btn.onclick = () => submitCallChoice('B', activeScenario);

    speakMessage(activeScenario.pitch);
  }

  updateProgressBars();
  saveToLocalStorage();
}

function submitCallChoice(choiceKey, scenario) {
  stopUtterance();
  const dialog = document.getElementById('callDialogBox');
  const decisionGrid = document.getElementById('callDecisionGrid');
  const dismissBtn = document.getElementById('callDismissBtn');

  const chosen = scenario.choices[choiceKey];

  if (chosen.consequence === 'scammed') {
    dialog.innerHTML = `<span class="text-brand-red font-semibold">${chosen.dialog}</span>`;
    speakMessage(chosen.dialog);

    // deduct confidence
    confidenceScore = Math.max(confidenceScore - 15, 0);
  } else {
    dialog.innerHTML = `<span class="text-brand-green font-semibold">${chosen.dialog}</span>`;
    speakMessage(chosen.dialog);

    // reward XP & stats
    rewardXpPoints(100);
    completedModules.add('callSim');
    awardBadge('fraud_fighter');
    fraudsBlockedCount++;
    confidenceScore = Math.min(confidenceScore + 20, 100);

    triggerSuccessConfetti();
  }

  decisionGrid.classList.add('hidden');
  dismissBtn.classList.remove('hidden');

  updateProgressBars();
  saveToLocalStorage();
}

function closePhishingCall() {
  stopUtterance();
  document.getElementById('callOverlay').classList.add('hidden');
}

// ==========================================
// 18. GAMIFICATION & BADGES SYSTEM
// ==========================================
function rewardXpPoints(points) {
  userXp += points;

  // Calculate Level (1 Level per 200 XP)
  const previousLevel = userLevel;
  userLevel = Math.floor(userXp / 200) + 1;

  if (userLevel > previousLevel) {
    triggerLevelUpModal();
  }
}

function triggerLevelUpModal() {
  triggerSuccessConfetti();
  showToastNotification(`🎉 LEVEL UP! You reached Level ${userLevel}!`, "success");
}

function awardBadge(badgeId) {
  if (!unlockedBadges.has(badgeId)) {
    unlockedBadges.add(badgeId);
    showToastNotification(`🏆 BADGE UNLOCKED: ${badgeId.replace('_', ' ').toUpperCase()}`, "success");
    triggerSuccessConfetti();

    // Check if 100% confidence achieved for Digital Champ
    if (confidenceScore >= 100) {
      setTimeout(() => awardBadge('digital_champ'), 2000);
    }
  }
}

function renderBadgesPanel() {
  const container = document.getElementById('badgeContainer');
  if (!container) return;

  container.innerHTML = '';

  const badges = [
    { id: 'beginner', name: 'Beginner', desc: 'Welcome module checked', icon: 'sparkles' },
    { id: 'upi_learner', name: 'UPI Learner', desc: 'Completed transactions safely', icon: 'zap' },
    { id: 'fraud_fighter', name: 'Fraud Fighter', desc: 'Blocked a simulator scam call', icon: 'shield' },
    { id: 'digital_champ', name: 'Digital Champion', desc: 'Achieved 100% confidence score', icon: 'trophy' },
    { id: 'banking_expert', name: 'Banking Expert', desc: 'Finished all guided lessons', icon: 'award' }
  ];

  badges.forEach((b) => {
    const isUnlocked = unlockedBadges.has(b.id);
    const opacityClass = isUnlocked ? 'opacity-100 border-brand-orange/60 bg-brand-orange/10 text-brand-orange' : 'opacity-40 border-brand-border bg-slate-900/60 text-slate-500';
    const textGlow = isUnlocked ? 'text-white' : 'text-slate-500';

    const card = document.createElement('div');
    card.className = `p-2.5 rounded-xl border flex flex-col items-center text-center transition-all ${opacityClass}`;
    card.innerHTML = `
      <i data-lucide="${b.icon}" class="w-6 h-6 mb-1"></i>
      <h6 class="text-[9px] font-black tracking-wide ${textGlow} uppercase">${b.name}</h6>
      <p class="text-[7.5px] text-slate-400 mt-0.5 leading-tight">${b.desc}</p>
    `;
    container.appendChild(card);
  });

  lucide.createIcons();
}

function updateProgressBars() {
  // Update Level metrics inside badges card
  const xpBar = document.getElementById('xpProgressBar');
  if (xpBar) {
    const progressInCurrentLevel = userXp % 200;
    const progressPercent = (progressInCurrentLevel / 200) * 100;
    xpBar.style.width = `${progressPercent}%`;
    const levelLabel = document.getElementById('levelLabel');
    if (levelLabel) levelLabel.textContent = userLevel;
    const xpLabel = document.getElementById('xpLabel');
    if (xpLabel) xpLabel.textContent = progressInCurrentLevel;
  }

  // Update Sandbox Confidence Circle
  const confidenceCircle = document.getElementById('confidenceCircle');
  const confidenceText = document.getElementById('confidenceText');
  const modulesRatio = document.getElementById('modulesRatio');
  const moduleProgressBar = document.getElementById('moduleProgressBar');

  if (confidenceCircle) {
    const percent = Math.min(Math.max(confidenceScore, 0), 100);
    const maxOffset = 251;
    const offset = maxOffset - (percent / 100) * maxOffset;
    confidenceCircle.style.strokeDashoffset = offset;
    confidenceText.textContent = `${percent}%`;
  }

  if (modulesRatio) {
    const numCompleted = completedModules.size;
    modulesRatio.textContent = `${numCompleted} / 4`;
    moduleProgressBar.style.width = `${(numCompleted / 4) * 100}%`;
  }

  // Update Agent Dependency Bar
  const dependencyBar = document.getElementById('dependencyProgressBar');
  const dependencyBadge = document.getElementById('dependencyBadge');
  if (dependencyBar) {
    const dependencyVal = Math.max(90 - (confidenceScore - 50) * 1.5, 10);
    dependencyBar.style.width = `${dependencyVal}%`;

    if (dependencyVal > 75) {
      dependencyBar.className = "h-full bg-brand-red rounded-full transition-all duration-700";
      dependencyBadge.className = "px-2 py-0.5 text-[9px] font-extrabold bg-brand-red/10 text-brand-red border border-brand-red/30 rounded uppercase tracking-wider";
      dependencyBadge.textContent = "High (" + Math.round(dependencyVal) + "%)";
    } else if (dependencyVal > 40) {
      dependencyBar.className = "h-full bg-brand-orange rounded-full transition-all duration-700";
      dependencyBadge.className = "px-2 py-0.5 text-[9px] font-extrabold bg-brand-orange/10 text-brand-orange border border-brand-orange/30 rounded uppercase tracking-wider";
      dependencyBadge.textContent = "Medium (" + Math.round(dependencyVal) + "%)";
    } else {
      dependencyBar.className = "h-full bg-brand-green rounded-full transition-all duration-700";
      dependencyBadge.className = "px-2 py-0.5 text-[9px] font-extrabold bg-brand-green/10 text-brand-green border border-brand-green/30 rounded uppercase tracking-wider";
      dependencyBadge.textContent = "Low (" + Math.round(dependencyVal) + "%)";
    }
  }

  // Live update the analytics boxes
  const analyticPractices = document.getElementById('analyticPractices');
  const analyticFrauds = document.getElementById('analyticFrauds');
  if (analyticPractices) {
    analyticPractices.textContent = practicesCount;
    analyticFrauds.textContent = fraudsBlockedCount;
  }
}

// ==========================================
// 19. ANALYTICS GRAPHS & CANVAS DRAWER
// ==========================================
function startAnalyticsTimer() {
  const timeEl = document.getElementById('analyticTimeSpent');

  learningTimeTimer = setInterval(() => {
    timeSpentSeconds++;

    const minutes = Math.floor(timeSpentSeconds / 60);
    const secs = timeSpentSeconds % 60;

    if (timeEl) {
      timeEl.textContent = `${minutes}m ${secs}s`;
    }

    // Save state occasionally
    if (timeSpentSeconds % 30 === 0) {
      saveToLocalStorage();
    }
  }, 1000);
}

function drawAnalyticsGraph() {
  const canvas = document.getElementById('analyticsChartCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // Set dimensions
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = rect.height;

  // Clear Canvas
  ctx.clearRect(0, 0, w, h);

  // Set line styling
  ctx.strokeStyle = "rgba(30, 47, 77, 0.4)";
  ctx.lineWidth = 1;

  // Draw Grid lines
  const gridRows = 4;
  for (let i = 0; i <= gridRows; i++) {
    const yVal = (h - 20) * (i / gridRows) + 10;
    ctx.beginPath();
    ctx.moveTo(10, yVal);
    ctx.lineTo(w - 10, yVal);
    ctx.stroke();
  }

  // Data Points representing safety performance
  // 5 dummy steps of user learning progress
  const points = [
    { x: 20, y: h - 15 },
    { x: w * 0.25, y: h - (confidenceScore * 0.5) },
    { x: w * 0.5, y: h - (confidenceScore * 0.7) },
    { x: w * 0.75, y: h - (confidenceScore * 0.85) },
    { x: w - 20, y: h - (confidenceScore * 0.95) }
  ];

  // Draw smooth curve line
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    const xc = (points[i].x + points[i - 1].x) / 2;
    const yc = (points[i].y + points[i - 1].y) / 2;
    ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
  }
  ctx.quadraticCurveTo(points[points.length - 2].x, points[points.length - 2].y, points[points.length - 1].x, points[points.length - 1].y);

  ctx.strokeStyle = "#FF5A00"; // Brand Orange line
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Draw gradient under curve
  ctx.lineTo(points[points.length - 1].x, h - 5);
  ctx.lineTo(points[0].x, h - 5);
  ctx.closePath();

  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, "rgba(255, 90, 0, 0.25)");
  gradient.addColorStop(1, "rgba(255, 90, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fill();

  // Draw Dot nodes on data
  points.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
    ctx.fillStyle = "#10B981"; // green dot
    ctx.fill();
    ctx.strokeStyle = "#0B1528";
    ctx.lineWidth = 1;
    ctx.stroke();
  });
}

function renderLeaderboardTable() {
  const container = document.getElementById('leaderboardBody');
  if (!container) return;

  container.innerHTML = '';

  leaderboardData.forEach((row, idx) => {
    const tr = document.createElement('tr');
    tr.className = 'border-b border-brand-border/60 text-[10px] text-slate-300';
    tr.innerHTML = `
      <td class="py-2.5 pl-2 font-bold text-brand-orange">#${idx + 1}</td>
      <td class="py-2.5 font-semibold text-white">${row.name}</td>
      <td class="py-2.5 font-mono text-brand-green">${row.score} pts</td>
      <td class="py-2.5 pr-2 text-slate-500">${row.date}</td>
    `;
    container.appendChild(tr);
  });
}

// ==========================================
// 20. VISUAL POLISH & CONFETTI ENGINE
// ==========================================
function triggerSuccessConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;

  canvas.classList.remove('hidden');
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#FF5A00', '#10B981', '#3B82F6', '#FBBF24', '#EC4899'];
  const particles = [];

  for (let i = 0; i < 75; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 4 + 2,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }

  let animationFrameId;

  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, idx) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.tilt = Math.sin(p.tiltAngle - idx / 3) * 15;

      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();

      // Reset particles when falling off bottom screen boundaries
      if (p.y > canvas.height) {
        particles[idx] = {
          x: Math.random() * canvas.width,
          y: -20,
          r: p.r,
          d: p.d,
          color: p.color,
          tilt: p.tilt,
          tiltAngleIncremental: p.tiltAngleIncremental,
          tiltAngle: p.tiltAngle
        };
      }
    });

    animationFrameId = requestAnimationFrame(drawConfetti);
  }

  // Run animation
  drawConfetti();

  // Stop confetti after 3.5 seconds
  setTimeout(() => {
    cancelAnimationFrame(animationFrameId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.classList.add('hidden');
  }, 3500);
}

// Toast Notifier
function showToastNotification(message, type = "success") {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  const borderCol = type === 'success' ? 'border-brand-green bg-brand-green/10 text-brand-green' : 'border-brand-red bg-brand-red/10 text-brand-red';

  toast.className = `p-3 rounded-xl border flex items-center gap-2 text-xs font-bold shadow-2xl transition-all duration-300 animate-toast-in-out ${borderCol} pointer-events-auto`;

  const icon = type === 'success' ? 'check-circle' : 'alert-circle';
  toast.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4"></i> <span>${message}</span>`;

  container.appendChild(toast);
  lucide.createIcons();

  // Auto-fade
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3200);
}

// ==========================================
// 18. GLOBAL RECONCILIATION FOR HTML ONCLICK HANDLERS
// ==========================================
function toggleAccessibility(type) {
  if (type === 'contrast') {
    const btn = document.getElementById('btnA11yContrast');
    if (btn) btn.click();
  } else if (type === 'text') {
    const btn = document.getElementById('btnA11yText');
    if (btn) btn.click();
  } else if (type === 'motion') {
    const btn = document.getElementById('btnA11yMotion');
    if (btn) btn.click();
  }
}

function switchSmartphoneTab(tabId) {
  switchTab(tabId);
}

function adjustSpeechSpeed(direction) {
  adjustRate(direction);
}

function stopSpeaking() {
  stopUtterance();
}

function repeatSpeaking() {
  repeatUtterance();
}

function startVoiceRecognition() {
  startSpeechRecognition();
}

function startChatLesson(type) {
  stopUtterance();
  if (type === 'balance') {
    const welcomeMsg = translations[currentLanguage]['startGuideBal'] || translations['en']['startGuideBal'];
    addChatMessage('assistant', welcomeMsg);
    speakMessage(welcomeMsg);
    enterSandboxMode('BALANCE_INQUIRY');
  } else if (type === 'upi') {
    const welcomeMsg = translations[currentLanguage]['startGuidePay'] || translations['en']['startGuidePay'];
    addChatMessage('assistant', welcomeMsg);
    speakMessage(welcomeMsg);
    enterSandboxMode('UPI_FORM');
  } else if (type === 'quiz') {
    const welcomeMsg = translations[currentLanguage]['startGuideQuiz'] || translations['en']['startGuideQuiz'];
    addChatMessage('assistant', welcomeMsg);
    speakMessage(welcomeMsg);
    switchTab('quiz');
  }
}

function prevLessonStep() {
  handleAcademyPrev();
}

function nextLessonStep() {
  handleAcademyNext();
}

function startQuizGame() {
  initiateQuizScreen();
}

function resetQuizView() {
  showQuizStartScreen();
}

function initiatePhishingCall() {
  startScamCall();
}

function handleChatSubmit(event) {
  if (event) event.preventDefault();
  sendUserText();
}

function changeLanguage(lang) {
  handleLanguageChange(lang);
}
