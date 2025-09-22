"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

type Locale = "en" | "fr" | "ar"

type Messages = Record<string, string>

const messages: Record<Locale, Messages> = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.activity": "Activity",
    "nav.metrics": "Metrics",
    "nav.timeTracking": "Time Tracking",
    "nav.tasks": "Tasks",
    "nav.profile": "Profile",
    "nav.settings": "Settings",
    "nav.pmDashboard": "PM Dashboard",
    "nav.teamPerformance": "Team Performance",
    "nav.projectHealth": "Project Health",
    "nav.codeReviews": "Code Reviews",
    "nav.analytics": "Analytics",
    "nav.planning": "Planning",
    "nav.reports": "Reports",
    "nav.leaderboard": "Leaderboard",

    // Header
    "header.searchPlaceholder": "Search...",

    // Settings
    "settings.title": "Settings",

    "tabs.general": "General",
    "tabs.notifications": "Notifications",
    "tabs.privacy": "Privacy",
    "tabs.team": "Team",

    "general.generalSettings": "General Settings",
    "general.generalSettingsDesc": "Configure your workspace and productivity preferences",
    "general.breakInterval": "Break Interval (minutes)",
    "general.dailyWorkHoursTarget": "Daily Work Hours Target",
    "general.timezone": "Timezone",
    "general.selectTimezone": "Select timezone",

    "appearance.title": "Appearance",
    "appearance.description": "Customize the look and feel of your workspace",
    "appearance.darkMode": "Dark Mode",
    "appearance.darkModeDesc": "Switch between light and dark themes",
    "appearance.compactView": "Compact View",
    "appearance.compactViewDesc": "Use a more compact layout",
    "appearance.showAnimations": "Show Animations",
    "appearance.showAnimationsDesc": "Enable UI animations and transitions",

    "notifications.notificationPreferences": "Notification Preferences",
    "notifications.description": "Choose what notifications you want to receive",
    "notifications.breakReminders": "Break Reminders",
    "notifications.breakRemindersDesc": "Get notified when it's time for a break",
    "notifications.deadlineAlerts": "Deadline Alerts",
    "notifications.deadlineAlertsDesc": "Receive alerts for upcoming deadlines",
    "notifications.achievementNotifications": "Achievement Notifications",
    "notifications.achievementNotificationsDesc": "Get notified about productivity milestones",
    "notifications.weeklyReports": "Weekly Reports",
    "notifications.weeklyReportsDesc": "Receive weekly productivity summaries",

    "notifications.channelsTitle": "Notification Channels",
    "notifications.channelsDesc": "Choose how you want to receive notifications",
    "notifications.email": "Email Notifications",
    "notifications.emailDesc": "Receive notifications via email",
    "notifications.desktop": "Desktop Notifications",
    "notifications.desktopDesc": "Show desktop notifications",
    "notifications.mobilePush": "Mobile Push Notifications",
    "notifications.mobilePushDesc": "Receive push notifications on mobile",

    "privacy.privacyData": "Privacy & Data",
    "privacy.description": "Control your privacy settings and data collection",
    "privacy.activityTracking": "Activity Tracking",
    "privacy.activityTrackingDesc": "Allow tracking of your coding activities",
    "privacy.screenCapture": "Screen Capture",
    "privacy.screenCaptureDesc": "Enable periodic screen captures for analysis",
    "privacy.keystrokeAnalytics": "Keystroke Analytics",
    "privacy.keystrokeAnalyticsDesc": "Analyze typing patterns for insights",
    "privacy.usageAnalytics": "Usage Analytics",
    "privacy.usageAnalyticsDesc": "Share anonymous usage data to improve the product",
    "privacy.dataManagement": "Data Management",
    "privacy.dataManagementDesc": "Manage your personal data and privacy",
    "privacy.dataRetention": "Data Retention Period",
    "privacy.selectRetention": "Select retention period",
    "privacy.exportData": "Export Data",
    "privacy.deleteAccount": "Delete Account",

    "team.teamSettings": "Team Settings",
    "team.teamSettingsDesc": "Manage team-wide settings and permissions",
    "team.teamName": "Team Name",
    "team.defaultProject": "Default Project",
    "team.selectDefaultProject": "Select default project",
    "team.requireTimeTracking": "Require Time Tracking",
    "team.requireTimeTrackingDesc": "Make time tracking mandatory for all team members",
    "team.shareAnalytics": "Share Team Analytics",
    "team.shareAnalyticsDesc": "Allow team members to view aggregated analytics",
    "team.teamMembers": "Team Members",
    "team.teamMembersDesc": "Manage team member access and permissions",
    "team.role.admin": "Admin",
    "team.role.member": "Member",
    "team.role.viewer": "Viewer",
    "team.remove": "Remove",
    "team.inviteMember": "Invite Team Member",

    // Language names
    "lang.english": "English",
    "lang.arabic": "Arabic",
    "lang.french": "French",
    
    // Units and generic
    "label.language": "Language",
    "unit.minutes": "minutes",
    "unit.hours": "hours",
    // Timezones
    "timezone.pacific": "Pacific Time (UTC-8)",
    "timezone.mountain": "Mountain Time (UTC-7)",
    "timezone.central": "Central Time (UTC-6)",
    "timezone.eastern": "Eastern Time (UTC-5)",
    "timezone.utc": "UTC",
    // Durations
    "duration.3months": "3 months",
    "duration.6months": "6 months",
    "duration.1year": "1 year",
    "duration.2years": "2 years",
    "duration.indefinite": "Indefinite",


    // Leaderboard
    "leaderboard.title": "Leaderboard",
    "leaderboard.subtitle": "Top performers and team rankings",
    "leaderboard.timeframe": "Timeframe",
    "leaderboard.daily": "Daily",
    "leaderboard.weekly": "Weekly",
    "leaderboard.monthly": "Monthly",
    "leaderboard.allTime": "All time",
    "leaderboard.category": "Category",
    "leaderboard.productivity": "Productivity",
    "leaderboard.codingTime": "Coding time",
    "leaderboard.focusScore": "Focus score",
    "leaderboard.teamFilter": "Team",
    "leaderboard.allTeams": "All",
    "leaderboard.myTeam": "My team",
    "leaderboard.rank": "Rank",
    "leaderboard.developer": "Developer",
    "leaderboard.score": "Score",
    "leaderboard.time": "Time",
    "leaderboard.focus": "Focus",
    "leaderboard.streak": "Streak",
    "leaderboard.badges": "Badges",
    "leaderboard.viewProfile": "View Profile",
    "leaderboard.topPerformer": "Top Performer",
    "leaderboard.teamAverage": "Team Average",
    "leaderboard.yourRank": "Your Rank",
    "leaderboard.points": "points",
    "leaderboard.searchPlaceholder": "Search developers...",
    "leaderboard.rowsPerPage": "Rows per page",
    "leaderboard.noResults": "No results found",


    // Landing
    "landing.brand": "DevFlow Insight",
    "landing.signIn": "Sign in",
    "landing.enterDashboard": "Enter Dashboard",
    "landing.title": "Build better. Focus deeper.",
    "landing.subtitle": "A modern developer productivity and project platform. Metrics, focus, tasks, and insights in one place.",
    "landing.getStarted": "Get started",
    "landing.footer": "© DevFlow",
  },
  ar: {
    // Navigation
    "nav.dashboard": "لوحة التحكم",
    "nav.activity": "النشاط",
    "nav.metrics": "المقاييس",
    "nav.timeTracking": "تتبع الوقت",
    "nav.tasks": "المهام",
    "nav.profile": "الملف الشخصي",
    "nav.settings": "الإعدادات",
    "nav.pmDashboard": "لوحة المدير",
    "nav.teamPerformance": "أداء الفريق",
    "nav.projectHealth": "صحة المشروع",
    "nav.codeReviews": "مراجعات الشفرة",
    "nav.analytics": "التحليلات",
    "nav.planning": "التخطيط",
    "nav.reports": "التقارير",
    "nav.leaderboard": "لوحة الصدارة",

    // Header
    "header.searchPlaceholder": "ابحث...",

    // Settings
    "settings.title": "الإعدادات",

    "tabs.general": "عام",
    "tabs.notifications": "الإشعارات",
    "tabs.privacy": "الخصوصية",
    "tabs.team": "الفريق",

    "general.generalSettings": "إعدادات عامة",
    "general.generalSettingsDesc": "اضبط بيئة العمل وتفضيلات الإنتاجية",
    "general.breakInterval": "فاصل الاستراحة (بالدقائق)",
    "general.dailyWorkHoursTarget": "هدف ساعات العمل اليومية",
    "general.timezone": "المنطقة الزمنية",
    "general.selectTimezone": "اختر المنطقة الزمنية",

    "appearance.title": "المظهر",
    "appearance.description": "خصص مظهر بيئة عملك",
    "appearance.darkMode": "الوضع الداكن",
    "appearance.darkModeDesc": "التبديل بين الوضع الفاتح والداكن",
    "appearance.compactView": "عرض مدمج",
    "appearance.compactViewDesc": "استخدم تخطيطًا أكثر دمجًا",
    "appearance.showAnimations": "إظهار الحركات",
    "appearance.showAnimationsDesc": "تفعيل الحركات والانتقالات في الواجهة",

    "notifications.notificationPreferences": "تفضيلات الإشعارات",
    "notifications.description": "اختر الإشعارات التي ترغب في تلقيها",
    "notifications.breakReminders": "تذكيرات الاستراحة",
    "notifications.breakRemindersDesc": "تلقي إشعار عند وقت الاستراحة",
    "notifications.deadlineAlerts": "تنبيهات المواعيد النهائية",
    "notifications.deadlineAlertsDesc": "تلقي تنبيهات بالمواعيد القادمة",
    "notifications.achievementNotifications": "إشعارات الإنجازات",
    "notifications.achievementNotificationsDesc": "تلقي إشعارات حول إنجازات الإنتاجية",
    "notifications.weeklyReports": "تقارير أسبوعية",
    "notifications.weeklyReportsDesc": "تلقي ملخصات إنتاجية أسبوعية",

    "privacy.privacyData": "الخصوصية والبيانات",
    "privacy.description": "تحكم في إعدادات الخصوصية وجمع البيانات",
    "privacy.activityTracking": "تتبع النشاط",
    "privacy.activityTrackingDesc": "السماح بتتبع أنشطة الترميز الخاصة بك",
    "privacy.screenCapture": "لقطات الشاشة",
    "privacy.screenCaptureDesc": "تمكين لقطات شاشة دورية للتحليل",
    "privacy.keystrokeAnalytics": "تحليلات ضغطات المفاتيح",
    "privacy.keystrokeAnalyticsDesc": "تحليل أنماط الكتابة للحصول على رؤى",
    "privacy.usageAnalytics": "تحليلات الاستخدام",
    "privacy.usageAnalyticsDesc": "مشاركة بيانات استخدام مجهولة لتحسين المنتج",
    "privacy.dataManagement": "إدارة البيانات",
    "privacy.dataManagementDesc": "إدارة بياناتك الشخصية وخصوصيتك",
    "privacy.dataRetention": "فترة الاحتفاظ بالبيانات",
    "privacy.selectRetention": "اختر فترة الاحتفاظ",
    "privacy.exportData": "تصدير البيانات",
    "privacy.deleteAccount": "حذف الحساب",

    "team.teamSettings": "إعدادات الفريق",
    "team.teamSettingsDesc": "إدارة إعدادات الفريق والأذونات",
    "team.teamName": "اسم الفريق",
    "team.defaultProject": "المشروع الافتراضي",
    "team.selectDefaultProject": "اختر المشروع الافتراضي",
    "team.requireTimeTracking": "طلب تتبع الوقت",
    "team.requireTimeTrackingDesc": "جعل تتبع الوقت إلزاميًا لجميع أعضاء الفريق",
    "team.shareAnalytics": "مشاركة تحليلات الفريق",
    "team.shareAnalyticsDesc": "السماح لأعضاء الفريق برؤية التحليلات المجمعة",
    "team.teamMembers": "أعضاء الفريق",
    "team.teamMembersDesc": "إدارة وصول الأعضاء والأذونات",
    "team.role.admin": "مسؤول",
    "team.role.member": "عضو",
    "team.role.viewer": "عارض",
    "team.remove": "إزالة",
    "team.inviteMember": "دعوة عضو فريق",

    // Language names
    "lang.english": "الإنجليزية",
    "lang.arabic": "العربية",
    "lang.french": "الفرنسية",
    
    // Units and generic
    "label.language": "اللغة",
    "unit.minutes": "دقيقة",
    "unit.hours": "ساعة",
    // Timezones
    "timezone.pacific": "توقيت المحيط الهادئ (UTC-8)",
    "timezone.mountain": "توقيت الجبال (UTC-7)",
    "timezone.central": "التوقيت المركزي (UTC-6)",
    "timezone.eastern": "توقيت الساحل الشرقي (UTC-5)",
    "timezone.utc": "UTC",
    // Durations
    "duration.3months": "3 أشهر",
    "duration.6months": "6 أشهر",
    "duration.1year": "سنة واحدة",
    "duration.2years": "سنتان",
    "duration.indefinite": "غير محددة",


    // Leaderboard
    "leaderboard.title": "لوحة الصدارة",
    "leaderboard.subtitle": "أفضل المؤدين وترتيب الفريق",
    "leaderboard.timeframe": "الإطار الزمني",
    "leaderboard.daily": "يومي",
    "leaderboard.weekly": "أسبوعي",
    "leaderboard.monthly": "شهري",
    "leaderboard.allTime": "كل الوقت",
    "leaderboard.category": "الفئة",
    "leaderboard.productivity": "الإنتاجية",
    "leaderboard.codingTime": "وقت البرمجة",
    "leaderboard.focusScore": "درجة التركيز",
    "leaderboard.teamFilter": "الفريق",
    "leaderboard.allTeams": "الكل",
    "leaderboard.myTeam": "فريقي",
    "leaderboard.rank": "الترتيب",
    "leaderboard.developer": "المطور",
    "leaderboard.score": "النتيجة",
    "leaderboard.time": "الوقت",
    "leaderboard.focus": "التركيز",
    "leaderboard.streak": "سلسلة الإنجاز",
    "leaderboard.badges": "الشارات",
    "leaderboard.viewProfile": "عرض الملف",
    "leaderboard.topPerformer": "الأعلى أداءً",
    "leaderboard.teamAverage": "متوسط الفريق",
    "leaderboard.yourRank": "ترتيبك",
    "leaderboard.points": "نقطة",
    "leaderboard.searchPlaceholder": "ابحث عن المطورين...",
    "leaderboard.rowsPerPage": "صفوف لكل صفحة",
    "leaderboard.noResults": "لا توجد نتائج",

    // Landing
    "landing.brand": "ديف فلو إنسايت",
    "landing.signIn": "تسجيل الدخول",
    "landing.enterDashboard": "دخول لوحة التحكم",
    "landing.title": "ابنِ بشكل أفضل. ركّز بعمق.",
    "landing.subtitle": "منصة حديثة لإنتاجية المطورين وإدارة المشاريع. المقاييس، التركيز، المهام، والرؤى في مكان واحد.",
    "landing.getStarted": "ابدأ الآن",
    "landing.footer": "© ديف فلو",
  },
  fr: {
    // Navigation
    "nav.dashboard": "Tableau de bord",
    "nav.activity": "Activité",
    "nav.metrics": "Indicateurs",
    "nav.timeTracking": "Suivi du temps",
    "nav.tasks": "Tâches",
    "nav.profile": "Profil",
    "nav.settings": "Paramètres",
    "nav.pmDashboard": "Tableau PM",
    "nav.teamPerformance": "Performance de l'équipe",
    "nav.projectHealth": "Santé du projet",
    "nav.codeReviews": "Relectures de code",
    "nav.analytics": "Analyses",
    "nav.planning": "Planification",
    "nav.reports": "Rapports",
    "nav.leaderboard": "Classement",

    // Header
    "header.searchPlaceholder": "Rechercher...",

    // Settings
    "settings.title": "Paramètres",

    "tabs.general": "Général",
    "tabs.notifications": "Notifications",
    "tabs.privacy": "Confidentialité",
    "tabs.team": "Équipe",

    "general.generalSettings": "Paramètres généraux",
    "general.generalSettingsDesc": "Configurez votre espace de travail et vos préférences de productivité",
    "general.breakInterval": "Intervalle de pause (minutes)",
    "general.dailyWorkHoursTarget": "Objectif d'heures de travail quotidiennes",
    "general.timezone": "Fuseau horaire",
    "general.selectTimezone": "Sélectionner un fuseau horaire",

    "appearance.title": "Apparence",
    "appearance.description": "Personnalisez l'apparence de votre espace de travail",
    "appearance.darkMode": "Mode sombre",
    "appearance.darkModeDesc": "Basculer entre les thèmes clair et sombre",
    "appearance.compactView": "Vue compacte",
    "appearance.compactViewDesc": "Utiliser une mise en page plus compacte",
    "appearance.showAnimations": "Afficher les animations",
    "appearance.showAnimationsDesc": "Activer les animations et transitions de l'interface",

    "notifications.notificationPreferences": "Préférences de notification",
    "notifications.description": "Choisissez les notifications que vous souhaitez recevoir",
    "notifications.breakReminders": "Rappels de pause",
    "notifications.breakRemindersDesc": "Être averti lorsqu'il est temps de faire une pause",
    "notifications.deadlineAlerts": "Alertes d'échéance",
    "notifications.deadlineAlertsDesc": "Recevoir des alertes pour les échéances à venir",
    "notifications.achievementNotifications": "Notifications d'accomplissement",
    "notifications.achievementNotificationsDesc": "Être informé des jalons de productivité",
    "notifications.weeklyReports": "Rapports hebdomadaires",
    "notifications.weeklyReportsDesc": "Recevoir des résumés hebdomadaires de productivité",

    "notifications.channelsTitle": "Canaux de notification",
    "notifications.channelsDesc": "Choisissez comment vous souhaitez recevoir les notifications",
    "notifications.email": "Notifications par e-mail",
    "notifications.emailDesc": "Recevoir des notifications par e-mail",
    "notifications.desktop": "Notifications sur le bureau",
    "notifications.desktopDesc": "Afficher les notifications sur le bureau",
    "notifications.mobilePush": "Notifications push mobiles",
    "notifications.mobilePushDesc": "Recevoir des notifications push sur mobile",

    "privacy.privacyData": "Confidentialité et données",
    "privacy.description": "Contrôlez vos paramètres de confidentialité et de collecte de données",
    "privacy.activityTracking": "Suivi d'activité",
    "privacy.activityTrackingDesc": "Autoriser le suivi de vos activités de codage",
    "privacy.screenCapture": "Capture d’écran",
    "privacy.screenCaptureDesc": "Activer des captures d’écran périodiques pour l’analyse",
    "privacy.keystrokeAnalytics": "Analyse des frappes",
    "privacy.keystrokeAnalyticsDesc": "Analyser les schémas de frappe pour obtenir des insights",
    "privacy.usageAnalytics": "Analyses d’utilisation",
    "privacy.usageAnalyticsDesc": "Partager des données d’utilisation anonymisées pour améliorer le produit",
    "privacy.dataManagement": "Gestion des données",
    "privacy.dataManagementDesc": "Gérer vos données personnelles et votre confidentialité",
    "privacy.dataRetention": "Période de conservation des données",
    "privacy.selectRetention": "Sélectionner la période de conservation",
    "privacy.exportData": "Exporter les données",
    "privacy.deleteAccount": "Supprimer le compte",

    "team.teamSettings": "Paramètres de l'équipe",
    "team.teamSettingsDesc": "Gérer les paramètres et permissions à l'échelle de l'équipe",
    "team.teamName": "Nom de l'équipe",
    "team.defaultProject": "Projet par défaut",
    "team.selectDefaultProject": "Sélectionner le projet par défaut",
    "team.requireTimeTracking": "Exiger le suivi du temps",
    "team.requireTimeTrackingDesc": "Rendre le suivi du temps obligatoire pour tous les membres de l'équipe",
    "team.shareAnalytics": "Partager les analyses de l'équipe",
    "team.shareAnalyticsDesc": "Autoriser les membres de l'équipe à voir les analyses agrégées",
    "team.teamMembers": "Membres de l'équipe",
    "team.teamMembersDesc": "Gérer l'accès et les permissions des membres de l'équipe",
    "team.role.admin": "Administrateur",
    "team.role.member": "Membre",
    "team.role.viewer": "Lecteur",
    "team.remove": "Supprimer",
    "team.inviteMember": "Inviter un membre de l'équipe",

    // Language names
    "lang.english": "Anglais",
    "lang.arabic": "Arabe",
    "lang.french": "Français",

    // Units and generic
    "label.language": "Langue",
    "unit.minutes": "minutes",
    "unit.hours": "heures",
    "timezone.pacific": "Heure du Pacifique (UTC-8)",
    "timezone.mountain": "Heure des Rocheuses (UTC-7)",
    "timezone.central": "Heure du Centre (UTC-6)",
    "timezone.eastern": "Heure de l'Est (UTC-5)",
    "timezone.utc": "UTC",
    "duration.3months": "3 mois",
    "duration.6months": "6 mois",
    "duration.1year": "1 an",
    "duration.2years": "2 ans",
    "duration.indefinite": "Indéfinie",

    // Leaderboard
    "leaderboard.title": "Classement",
    "leaderboard.subtitle": "Meilleurs performeurs et classements d'équipe",
    "leaderboard.timeframe": "Période",
    "leaderboard.daily": "Quotidien",
    "leaderboard.weekly": "Hebdomadaire",
    "leaderboard.monthly": "Mensuel",
    "leaderboard.allTime": "Depuis le début",
    "leaderboard.category": "Catégorie",
    "leaderboard.productivity": "Productivité",
    "leaderboard.codingTime": "Temps de code",
    "leaderboard.focusScore": "Score de focus",
    "leaderboard.teamFilter": "Équipe",
    "leaderboard.allTeams": "Toutes",
    "leaderboard.myTeam": "Mon équipe",
    "leaderboard.rank": "Rang",
    "leaderboard.developer": "Développeur",
    "leaderboard.score": "Score",
    "leaderboard.time": "Temps",
    "leaderboard.focus": "Focus",
    "leaderboard.streak": "Série",
    "leaderboard.badges": "Badges",
    "leaderboard.viewProfile": "Voir le profil",
    "leaderboard.topPerformer": "Meilleur performeur",
    "leaderboard.teamAverage": "Moyenne de l'équipe",
    "leaderboard.yourRank": "Votre rang",
    "leaderboard.points": "points",
    "leaderboard.searchPlaceholder": "Rechercher des développeurs...",
    "leaderboard.rowsPerPage": "Lignes par page",
    "leaderboard.noResults": "Aucun résultat",

    // Landing
    "landing.brand": "DevFlow Insight",
    "landing.signIn": "Se connecter",
    "landing.enterDashboard": "Accéder au tableau de bord",
    "landing.title": "Construisez mieux. Concentrez-vous plus profondément.",
    "landing.subtitle": "Une plateforme moderne de productivité des développeurs et de gestion de projet. Indicateurs, focus, tâches et insights en un seul endroit.",
    "landing.getStarted": "Commencer",
    "landing.footer": "© DevFlow",
  },
}

const I18nContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
} | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "en"
    const allowed: Locale[] = ["en", "fr", "ar"]
    const raw = window.localStorage.getItem("df_locale") as Locale | null
    const initial = raw && allowed.includes(raw) ? raw : "en"
    if (raw && !allowed.includes(raw)) {
      window.localStorage.removeItem("df_locale")
    }
    return initial
  })

  const setLocale = (l: Locale) => {
    setLocaleState(l)
    if (typeof window !== "undefined") {
      window.localStorage.setItem("df_locale", l)
    }
  }

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr"
    }
  }, [locale])

  const t = useMemo(() => {
    return (key: string) => {
      const dict = messages[locale] || {}
      const enDict = messages.en
      return dict[key] ?? enDict[key] ?? key
    }
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within an I18nProvider")
  return ctx
}
