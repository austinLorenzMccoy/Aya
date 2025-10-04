"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "yo" | "ha" | "pcm" | "ig"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    features: "Features",
    howItWorks: "How It Works",
    languages: "Languages",
    getStarted: "Get Started",

    // Hero
    voiceFirstBanking: "Voice-First Banking",
    heroTitle: "Bank with Your Voice",
    heroSubtitle: "Speak your language. Bank with your voice. Inclusive financial services for everyone in Nigeria.",
    enrollNow: "Enroll Now",
    watchDemo: "Watch Demo",

    // Stats
    languagesCount: "Languages",
    networkReady: "Network Ready",
    voiceFirst: "Voice-First",

    // Features
    builtForEveryone: "Built for Everyone",
    bankingAccessible: "Banking should be accessible to all",
    voiceFirstTitle: "Voice-First",
    voiceFirstDesc: "Speak naturally in your language. No typing required.",
    multilingualTitle: "Multilingual",
    multilingualDesc: "English, Pidgin, Hausa, Yoruba, and more languages supported.",
    secureTitle: "Secure",
    secureDesc: "Voice biometrics and OTP for maximum security.",
    fastLightTitle: "Fast & Light",
    fastLightDesc: "Works on 2G networks and low-end devices.",

    // CTA
    readyToStart: "Ready to Get Started?",
    joinThousands: "Join thousands using their voice to bank smarter",
    enrollVoiceNow: "Enroll Your Voice Now",

    // Footer
    voiceBankingForEveryone: "Voice Banking for Everyone",

    // Dashboard
    yourBalance: "Your Balance",
    tapToSpeak: "Tap to speak your command",
    sendMoney: "Send Money",
    voiceTransfer: "Voice Transfer",
    buyAirtime: "Buy Airtime",
    quickTopUp: "Quick Top-up",
    secure: "Secure",
    overview: "Overview",
    wallet: "Wallet",
    settings: "Settings",
    welcomeBack: "Welcome back",
    welcomeToAya: "Welcome to Aya",
    speakToGetStarted: "Speak your command to get started",
    totalBalance: "Total Balance",
    thisMonth: "this month",
    active: "Active",
    recentActivity: "Recent Activity",
    hoursAgo: "hours ago",
    yesterday: "Yesterday",
    quickActions: "Quick Actions",
    ayaTip: "Aya Tip",
    tipMessage: 'Say "Send money to Tunde" to quickly transfer funds using your voice',

    // Wallet
    viewAllTransactions: "View all your transactions and activity",
    filter: "Filter",
    export: "Export",
    type: "Type",
    recipient: "Recipient",
    date: "Date",
    time: "Time",
    amount: "Amount",
    status: "Status",
    completed: "Completed",
    sent: "Sent",
    received: "Received",
    airtime: "Airtime",
    bill: "Bill Payment",

    // Settings
    manageProfile: "Manage your profile, voice, and preferences",
    profile: "Profile",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    voiceEnrollment: "Voice Enrollment",
    voiceProfile: "Voice Profile",
    enrolledOn: "Enrolled on",
    reEnrollVoice: "Re-enroll Voice",
    languageRegion: "Language & Region",
    preferredLanguage: "Preferred Language",
    privacySecurity: "Privacy & Security",
    voiceVerification: "Voice Verification",
    requireVoiceMatch: "Require voice match for transactions",
    otpFallback: "OTP Fallback",
    useSmsCode: "Use SMS code if voice fails",
    deleteVoiceData: "Delete Voice Data",
  },
  yo: {
    // Navigation
    features: "Awọn ẹya",
    howItWorks: "Bawo ni o ṣe n ṣiṣẹ",
    languages: "Awọn ede",
    getStarted: "Bẹrẹ",

    // Hero
    voiceFirstBanking: "Ifowopamọ Ohun akọkọ",
    heroTitle: "Ṣe ifowopamọ pẹlu Ohun rẹ",
    heroSubtitle: "Sọ ede rẹ. Ṣe ifowopamọ pẹlu ohun rẹ. Awọn iṣẹ owo fun gbogbo eniyan ni Naijiria.",
    enrollNow: "Forukọsilẹ Bayi",
    watchDemo: "Wo Demo",

    // Stats
    languagesCount: "Awọn ede",
    networkReady: "Nẹtiwọọki Ṣetan",
    voiceFirst: "Ohun-Akọkọ",

    // Features
    builtForEveryone: "Ti a kọ fun Gbogbo eniyan",
    bankingAccessible: "Ifowopamọ yẹ ki o wà fun gbogbo eniyan",
    voiceFirstTitle: "Ohun-Akọkọ",
    voiceFirstDesc: "Sọ ni ede rẹ. Ko si kikọ ti o nilo.",
    multilingualTitle: "Ọpọlọpọ ede",
    multilingualDesc: "Gẹẹsi, Pidgin, Hausa, Yoruba, ati awọn ede miiran.",
    secureTitle: "Aabo",
    secureDesc: "Biometrics ohun ati OTP fun aabo to ga julọ.",
    fastLightTitle: "Yara & Fẹẹrẹ",
    fastLightDesc: "O n ṣiṣẹ lori awọn nẹtiwọọki 2G ati awọn ẹrọ kekere.",

    // CTA
    readyToStart: "Ṣetan lati Bẹrẹ?",
    joinThousands: "Darapọ mọ ẹgbẹẹgbẹrun ti n lo ohun wọn lati ṣe ifowopamọ",
    enrollVoiceNow: "Forukọsilẹ Ohun Rẹ Bayi",

    // Footer
    voiceBankingForEveryone: "Ifowopamọ Ohun fun Gbogbo eniyan",

    // Dashboard
    yourBalance: "Owo rẹ",
    tapToSpeak: "Tẹ lati sọ aṣẹ rẹ",
    sendMoney: "Fi Owo ranṣẹ",
    voiceTransfer: "Gbigbe Ohun",
    buyAirtime: "Ra Airtime",
    quickTopUp: "Fifun soke Kiakia",
    secure: "Aabo",
    overview: "Akopọ",
    wallet: "Apamọwọ",
    settings: "Eto",
    welcomeBack: "Kaabo pada",
    welcomeToAya: "Kaabo si Aya",
    speakToGetStarted: "Sọ aṣẹ rẹ lati bẹrẹ",
    totalBalance: "Lapapọ Owo",
    thisMonth: "oṣu yii",
    active: "Nṣiṣẹ",
    recentActivity: "Iṣẹ Aipẹ",
    hoursAgo: "wakati sẹhin",
    yesterday: "Ana",
    quickActions: "Awọn Iṣẹ Kiakia",
    ayaTip: "Imọran Aya",
    tipMessage: 'Sọ "Fi owo ranṣẹ si Tunde" lati gbe owo ni kiakia pẹlu ohun rẹ',

    // Wallet
    viewAllTransactions: "Wo gbogbo awọn iṣowo ati iṣẹ rẹ",
    filter: "Ṣẹ",
    export: "Gbe jade",
    type: "Iru",
    recipient: "Olugba",
    date: "Ọjọ",
    time: "Akoko",
    amount: "Iye",
    status: "Ipo",
    completed: "Ti pari",
    sent: "Ti firanṣẹ",
    received: "Ti gba",
    airtime: "Airtime",
    bill: "Isanwo Bill",

    // Settings
    manageProfile: "Ṣakoso profaili, ohun, ati awọn aṣayan rẹ",
    profile: "Profaili",
    fullName: "Orukọ Kikun",
    phoneNumber: "Nọmba Foonu",
    voiceEnrollment: "Iforukọsilẹ Ohun",
    voiceProfile: "Profaili Ohun",
    enrolledOn: "Forukọsilẹ ni",
    reEnrollVoice: "Tun forukọsilẹ Ohun",
    languageRegion: "Ede ati Agbegbe",
    preferredLanguage: "Ede ti o fẹran",
    privacySecurity: "Aṣiri ati Aabo",
    voiceVerification: "Ijẹrisi Ohun",
    requireVoiceMatch: "Beere ibaramu ohun fun awọn iṣowo",
    otpFallback: "OTP Ipada",
    useSmsCode: "Lo koodu SMS ti ohun ba kuna",
    deleteVoiceData: "Pa Data Ohun rẹ",
  },
  ha: {
    // Navigation
    features: "Abubuwan da muke bayarwa",
    howItWorks: "Yadda yake aiki",
    languages: "Harsuna",
    getStarted: "Fara",

    // Hero
    voiceFirstBanking: "Bankin Murya",
    heroTitle: "Banki da Muryarka",
    heroSubtitle: "Yi magana da harshenka. Yi banki da muryarka. Sabis na kudi ga duk mutane a Najeriya.",
    enrollNow: "Yi Rajista Yanzu",
    watchDemo: "Kalli Demo",

    // Stats
    languagesCount: "Harsuna",
    networkReady: "Shirye don 2G",
    voiceFirst: "Murya Farko",

    // Features
    builtForEveryone: "An gina don Kowa",
    bankingAccessible: "Banki ya kamata ya zama mai sauƙi ga kowa",
    voiceFirstTitle: "Murya Farko",
    voiceFirstDesc: "Yi magana da harshenka. Babu buƙatar rubutu.",
    multilingualTitle: "Harsuna da yawa",
    multilingualDesc: "Turanci, Pidgin, Hausa, Yarbanci, da sauran harsuna.",
    secureTitle: "Aminci",
    secureDesc: "Amincin murya da OTP don tsaro.",
    fastLightTitle: "Sauri da Sauƙi",
    fastLightDesc: "Yana aiki akan 2G da wayoyi masu rahusa.",

    // CTA
    readyToStart: "Shirye kake don Farawa?",
    joinThousands: "Shiga tare da dubban mutane da ke amfani da muryarsu don banki",
    enrollVoiceNow: "Yi Rajista da Muryarka Yanzu",

    // Footer
    voiceBankingForEveryone: "Bankin Murya don Kowa",

    // Dashboard
    yourBalance: "Kudinka",
    tapToSpeak: "Danna don yi magana",
    sendMoney: "Aika Kudi",
    voiceTransfer: "Canja Kudi",
    buyAirtime: "Sayi Recharge",
    quickTopUp: "Sauri",
    secure: "Aminci",
    overview: "Bayyani",
    wallet: "Jakar Kudi",
    settings: "Saiti",
    welcomeBack: "Barka da dawowa",
    welcomeToAya: "Barka da zuwa Aya",
    speakToGetStarted: "Yi magana don farawa",
    totalBalance: "Jimlar Kudi",
    thisMonth: "wannan wata",
    active: "Yana aiki",
    recentActivity: "Ayyukan Kwanan nan",
    hoursAgo: "awa da suka wuce",
    yesterday: "Jiya",
    quickActions: "Ayyuka Masu Sauri",
    ayaTip: "Shawarar Aya",
    tipMessage: 'Ka ce "Aika kudi zuwa ga Tunde" don canja kudi da sauri',

    // Wallet
    viewAllTransactions: "Duba duk ayyukan ku",
    filter: "Tace",
    export: "Fitar",
    type: "Nau'i",
    recipient: "Mai karɓa",
    date: "Ranar",
    time: "Lokaci",
    amount: "Adadi",
    status: "Matsayi",
    completed: "An kammala",
    sent: "An aika",
    received: "An karɓa",
    airtime: "Recharge",
    bill: "Biyan Kudin",

    // Settings
    manageProfile: "Sarrafa bayanan ku, murya, da zaɓuɓɓuka",
    profile: "Bayanan Sirri",
    fullName: "Cikakken Suna",
    phoneNumber: "Lambar Waya",
    voiceEnrollment: "Rajistar Murya",
    voiceProfile: "Bayanan Murya",
    enrolledOn: "An yi rajista a ranar",
    reEnrollVoice: "Sake Rajistar Murya",
    languageRegion: "Harshe da Yanki",
    preferredLanguage: "Harshen da kake so",
    privacySecurity: "Sirri da Tsaro",
    voiceVerification: "Tabbatar da Murya",
    requireVoiceMatch: "Buƙatar daidaita murya don ayyuka",
    otpFallback: "OTP Madadin",
    useSmsCode: "Yi amfani da lambar SMS idan murya ta kasa",
    deleteVoiceData: "Goge Bayanan Murya",
  },
  pcm: {
    // Navigation
    features: "Wetin we dey do",
    howItWorks: "How e dey work",
    languages: "Languages",
    getStarted: "Start Now",

    // Hero
    voiceFirstBanking: "Voice-First Banking",
    heroTitle: "Bank with Your Voice",
    heroSubtitle: "Talk your language. Bank with your voice. Money service for everybody for Naija.",
    enrollNow: "Register Now",
    watchDemo: "Watch Demo",

    // Stats
    languagesCount: "Languages",
    networkReady: "Network Ready",
    voiceFirst: "Voice-First",

    // Features
    builtForEveryone: "E dey for Everybody",
    bankingAccessible: "Banking suppose dey easy for everybody",
    voiceFirstTitle: "Voice-First",
    voiceFirstDesc: "Talk your language. No need to type anything.",
    multilingualTitle: "Plenty Languages",
    multilingualDesc: "English, Pidgin, Hausa, Yoruba, and more languages.",
    secureTitle: "E Secure",
    secureDesc: "Voice biometrics and OTP for maximum security.",
    fastLightTitle: "Fast & Light",
    fastLightDesc: "E dey work for 2G network and small phone.",

    // CTA
    readyToStart: "You don ready?",
    joinThousands: "Join thousands wey dey use their voice to bank",
    enrollVoiceNow: "Register Your Voice Now",

    // Footer
    voiceBankingForEveryone: "Voice Banking for Everybody",

    // Dashboard
    yourBalance: "Your Money",
    tapToSpeak: "Press to talk your command",
    sendMoney: "Send Money",
    voiceTransfer: "Voice Transfer",
    buyAirtime: "Buy Airtime",
    quickTopUp: "Quick Top-up",
    secure: "Secure",
    overview: "Overview",
    wallet: "Wallet",
    settings: "Settings",
    welcomeBack: "Welcome back",
    welcomeToAya: "Welcome to Aya",
    speakToGetStarted: "Talk your command make we start",
    totalBalance: "Total Money",
    thisMonth: "dis month",
    active: "Dey work",
    recentActivity: "Wetin Don Happen",
    hoursAgo: "hours wey don pass",
    yesterday: "Yesterday",
    quickActions: "Quick Things",
    ayaTip: "Aya Tip",
    tipMessage: 'Talk say "Send money to Tunde" make you quick transfer money with your voice',

    // Wallet
    viewAllTransactions: "See all your transactions and activity",
    filter: "Filter",
    export: "Export",
    type: "Type",
    recipient: "Person wey receive",
    date: "Date",
    time: "Time",
    amount: "Amount",
    status: "Status",
    completed: "Don finish",
    sent: "Don send",
    received: "Don receive",
    airtime: "Airtime",
    bill: "Bill Payment",

    // Settings
    manageProfile: "Manage your profile, voice, and wetin you like",
    profile: "Profile",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    voiceEnrollment: "Voice Registration",
    voiceProfile: "Voice Profile",
    enrolledOn: "You register on",
    reEnrollVoice: "Register Voice Again",
    languageRegion: "Language & Region",
    preferredLanguage: "Language wey you like",
    privacySecurity: "Privacy & Security",
    voiceVerification: "Voice Check",
    requireVoiceMatch: "Make voice match before transaction",
    otpFallback: "OTP Backup",
    useSmsCode: "Use SMS code if voice no work",
    deleteVoiceData: "Delete Voice Data",
  },
  ig: {
    // Navigation
    features: "Atụmatụ",
    howItWorks: "Otu O Si Arụ Ọrụ",
    languages: "Asụsụ",
    getStarted: "Malite",

    // Hero
    voiceFirstBanking: "Ịkwụ Ụgwọ Site n'olu",
    heroTitle: "Kwụọ ụgwọ site n'olu gị",
    heroSubtitle: "Kwuọ asụsụ gị. Kwụọ ụgwọ site n'olu gị. Ọrụ ego maka onye ọ bụla na Naịjirịa.",
    enrollNow: "Debanye aha Ugbu a",
    watchDemo: "Lelee Ngosipụta",

    // Stats
    languagesCount: "Asụsụ",
    networkReady: "Netwọk Dị Njikere",
    voiceFirst: "Olu Mbụ",

    // Features
    builtForEveryone: "Ewubere Maka Onye Ọ Bụla",
    bankingAccessible: "Ịkwụ ụgwọ kwesịrị ịdị mfe maka mmadụ niile",
    voiceFirstTitle: "Olu Mbụ",
    voiceFirstDesc: "Kwuọ n'asụsụ gị n'ụzọ nkịtị. Enweghị mkpa ide ihe.",
    multilingualTitle: "Ọtụtụ Asụsụ",
    multilingualDesc: "A na-akwado Bekee, Pidgin, Hausa, Yoruba, Igbo na asụsụ ndị ọzọ.",
    secureTitle: "Nchekwa",
    secureDesc: "Njirimara olu na OTP maka nchekwa kachasị.",
    fastLightTitle: "Ọsọ & Dị Mfe",
    fastLightDesc: "Na-arụ ọrụ na netwọk 2G na ngwaọrụ dị ala.",

    // CTA
    readyToStart: "Dị Njikere Ịmalite?",
    joinThousands: "Sonye na puku kwuru puku na-eji olu ha na-akwụ ụgwọ n'ụzọ amamihe",
    enrollVoiceNow: "Debanye Olu Gị Ugbu a",

    // Footer
    voiceBankingForEveryone: "Ịkwụ Ụgwọ Olu Maka Onye Ọ Bụla",

    // Dashboard
    yourBalance: "Balance Gị",
    tapToSpeak: "Kpatụ ka ị kwuo iwu gị",
    sendMoney: "Zipu Ego",
    voiceTransfer: "Nyefee Olu",
    buyAirtime: "Zụta Airtime",
    quickTopUp: "Ngwa Ngwa",
    secure: "Nchekwa",
    overview: "Nchịkọta",
    wallet: "Obere Akpa",
    settings: "Ntọala",
    welcomeBack: "Nabata",
    welcomeToAya: "Nabata na Aya",
    speakToGetStarted: "Kwuọ iwu gị ka ịmalite",
    totalBalance: "Balance Niile",
    thisMonth: "ọnwa a",
    active: "Na-arụ ọrụ",
    recentActivity: "Ọrụ Na-adịbeghị Anya",
    hoursAgo: "awa gara aga",
    yesterday: "Ụnyaahụ",
    quickActions: "Ọrụ Ngwa Ngwa",
    ayaTip: "Ndụmọdụ Aya",
    tipMessage: 'Kwuọ sị "Zipu ego nye Tunde" ka ị nwee ike ịnyefe ego ngwa ngwa site n\'olu gị',

    // Wallet
    viewAllTransactions: "Hụ azụmahịa gị niile na ọrụ",
    filter: "Nyocha",
    export: "Bupụ",
    type: "Ụdị",
    recipient: "Onye nnata",
    date: "Ụbọchị",
    time: "Oge",
    amount: "Ego",
    status: "Ọnọdụ",
    completed: "Emechara",
    sent: "Ezipụla",
    received: "Anatara",
    airtime: "Airtime",
    bill: "Ịkwụ ụgwọ",

    // Settings
    manageProfile: "Jikwaa profaịlụ gị, olu, na ihe ịchọrọ",
    profile: "Profaịlụ",
    fullName: "Aha Zurue Ezu",
    phoneNumber: "Nọmba Ekwentị",
    voiceEnrollment: "Ndebanye Aha Olu",
    voiceProfile: "Profaịlụ Olu",
    enrolledOn: "Ị debanyere aha na",
    reEnrollVoice: "Debanye Olu Ọzọ",
    languageRegion: "Asụsụ & Mpaghara",
    preferredLanguage: "Asụsụ ịchọrọ",
    privacySecurity: "Nzuzo & Nchekwa",
    voiceVerification: "Nleba Anya Olu",
    requireVoiceMatch: "Mee ka olu kwekọọ tupu azụmahịa",
    otpFallback: "OTP Nchekwa",
    useSmsCode: "Jiri koodu SMS ma ọ bụrụ na olu anaghị arụ ọrụ",
    deleteVoiceData: "Hichapụ Data Olu",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const stored = localStorage.getItem("aya:language")
    if (stored && ["en", "yo", "ha", "pcm", "ig"].includes(stored)) {
      setLanguageState(stored as Language)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("aya:language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
